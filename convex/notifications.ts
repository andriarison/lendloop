import { v } from "convex/values"

import {
  MAX_ROWS_PER_QUERY,
  NOTIFICATION_RETRY_DELAYS_MS,
  WEBHOOK_TIMEOUT_MS,
} from "./constants"
import { internal } from "./_generated/api"
import {
  env,
  internalAction,
  internalMutation,
  internalQuery,
} from "./_generated/server"
import {
  SIGNATURE_HEADER,
  signMessage,
  TIMESTAMP_HEADER,
  toUnixSeconds,
} from "./model/signatures"
import { dateRangeFields, notificationKindValidator } from "./model/validators"

const notificationArgs = { notificationId: v.id("notifications") }

const payloadValidator = v.object({
  ...dateRangeFields,
  eventId: v.id("notifications"),
  kind: notificationKindValidator,
  toolName: v.string(),
  recipient: v.object({ name: v.string(), email: v.string() }),
})

// Each attempt schedules the next one before sending, so a crashed send is
// still retried. The next run stops as soon as delivery is confirmed.
export const dispatch = internalMutation({
  args: notificationArgs,
  returns: v.null(),
  handler: async (ctx, { notificationId }) => {
    const notification = await ctx.db.get("notifications", notificationId)
    if (!notification || notification.state !== "pending") return null

    const nextDelay = NOTIFICATION_RETRY_DELAYS_MS[notification.attempts]
    if (nextDelay === undefined) {
      await ctx.db.patch("notifications", notificationId, { state: "failed" })
      return null
    }

    await ctx.db.patch("notifications", notificationId, {
      attempts: notification.attempts + 1,
    })
    await ctx.scheduler.runAfter(0, internal.notifications.send, {
      notificationId,
    })
    await ctx.scheduler.runAfter(nextDelay, internal.notifications.dispatch, {
      notificationId,
    })
    return null
  },
})

export const send = internalAction({
  args: notificationArgs,
  returns: v.null(),
  handler: async (ctx, { notificationId }) => {
    const payload = await ctx.runQuery(internal.notifications.getPayload, {
      notificationId,
    })
    if (!payload) return null

    const error = await postToN8n(JSON.stringify(payload))
    await ctx.runMutation(internal.notifications.recordAttempt, {
      notificationId,
      error,
    })
    return null
  },
})

async function postToN8n(body: string): Promise<string | null> {
  const url = new URL(env.N8N_WEBHOOK_URL)
  const timestamp = toUnixSeconds(Date.now())
  const signature = await signMessage(env.CONVEX_TO_N8N_SECRET, {
    timestamp,
    path: url.pathname,
    body,
  })

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        [TIMESTAMP_HEADER]: String(timestamp),
        [SIGNATURE_HEADER]: signature,
      },
      body,
      signal: AbortSignal.timeout(WEBHOOK_TIMEOUT_MS),
    })
    return response.ok ? null : `n8n answered ${response.status}`
  } catch {
    return "n8n is unreachable"
  }
}

export const getPayload = internalQuery({
  args: notificationArgs,
  returns: v.union(payloadValidator, v.null()),
  handler: async (ctx, { notificationId }) => {
    const notification = await ctx.db.get("notifications", notificationId)
    if (!notification) return null

    const [loan, recipient] = await Promise.all([
      ctx.db.get("loans", notification.loanId),
      ctx.db.get("users", notification.recipientId),
    ])
    const tool = loan && (await ctx.db.get("tools", loan.toolId))
    if (!loan || !recipient || !tool) return null

    return {
      eventId: notificationId,
      kind: notification.kind,
      toolName: tool.name,
      startDate: loan.startDate,
      endDate: loan.endDate,
      recipient: { name: recipient.name, email: recipient.email },
    }
  },
})

export const recordAttempt = internalMutation({
  args: { ...notificationArgs, error: v.union(v.string(), v.null()) },
  returns: v.null(),
  handler: async (ctx, { notificationId, error }) => {
    const notification = await ctx.db.get("notifications", notificationId)
    if (!notification || notification.state === "delivered") return null

    await ctx.db.patch(
      "notifications",
      notificationId,
      error === null
        ? { state: "delivered", lastError: null, deliveredAt: Date.now() }
        : { lastError: error }
    )
    return null
  },
})

export const retryFailed = internalMutation({
  args: {},
  returns: v.number(),
  handler: async (ctx) => {
    const failed = await ctx.db
      .query("notifications")
      .withIndex("by_state", (q) => q.eq("state", "failed"))
      .take(MAX_ROWS_PER_QUERY)
    for (const { _id } of failed) {
      await ctx.db.patch("notifications", _id, {
        state: "pending",
        attempts: 0,
      })
      await ctx.scheduler.runAfter(0, internal.notifications.dispatch, {
        notificationId: _id,
      })
    }
    return failed.length
  },
})
