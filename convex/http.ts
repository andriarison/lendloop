import { httpRouter } from "convex/server"

import { HTTP_STATUS } from "./constants"
import { internal } from "./_generated/api"
import { env, httpAction } from "./_generated/server"
import { isIsoDate, toIsoDate } from "./model/dates"
import { readSignedBody, toUnixSeconds } from "./model/signatures"

type ReminderReport = {
  loanId: string
  reminderDate: string
  status: "sent" | "failed"
}

const http = httpRouter()

function readBodyFromN8n(request: Request): Promise<string | null> {
  return readSignedBody(
    request,
    env.N8N_TO_CONVEX_SECRET,
    toUnixSeconds(Date.now())
  )
}

function reply(status: number, body: unknown): Response {
  return Response.json(body, { status })
}

function parseReminderReport(body: string): ReminderReport | null {
  try {
    const { loanId, reminderDate, status } = JSON.parse(body)
    const isValid =
      typeof loanId === "string" &&
      typeof reminderDate === "string" &&
      isIsoDate(reminderDate) &&
      (status === "sent" || status === "failed")
    return isValid ? { loanId, reminderDate, status } : null
  } catch {
    return null
  }
}

http.route({
  path: "/automation/overdue-loans",
  method: "GET",
  handler: httpAction(async (ctx, request) => {
    if ((await readBodyFromN8n(request)) === null) {
      return reply(HTTP_STATUS.unauthorized, { error: "invalid_signature" })
    }
    const loans = await ctx.runQuery(internal.reminders.listOverdue, {
      today: toIsoDate(Date.now()),
    })
    return reply(HTTP_STATUS.ok, { loans })
  }),
})

http.route({
  path: "/automation/reminders",
  method: "POST",
  handler: httpAction(async (ctx, request) => {
    const body = await readBodyFromN8n(request)
    if (body === null) {
      return reply(HTTP_STATUS.unauthorized, { error: "invalid_signature" })
    }
    const report = parseReminderReport(body)
    if (!report) {
      return reply(HTTP_STATUS.badRequest, { error: "invalid_body" })
    }
    const result = await ctx.runMutation(internal.reminders.record, report)
    const status =
      result === "unknown_loan" ? HTTP_STATUS.notFound : HTTP_STATUS.ok
    return reply(status, { result })
  }),
})

export default http
