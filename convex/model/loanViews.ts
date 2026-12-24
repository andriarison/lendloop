import { v, type Infer } from "convex/values"

import { MAX_ACTIVITY_PER_LOAN } from "../constants"
import type { Doc } from "../_generated/dataModel"
import type { QueryCtx } from "../_generated/server"
import {
  categoryValidator,
  dateRangeFields,
  loanStatusValidator,
  notificationKindValidator,
  notificationStateValidator,
  reminderStatusValidator,
} from "./validators"

const activityValidator = v.union(
  v.object({
    type: v.literal("notification"),
    id: v.id("notifications"),
    kind: notificationKindValidator,
    state: notificationStateValidator,
    attempts: v.number(),
    at: v.number(),
  }),
  v.object({
    type: v.literal("reminder"),
    id: v.id("reminders"),
    status: reminderStatusValidator,
    at: v.number(),
  })
)

export const loanViewValidator = v.object({
  ...dateRangeFields,
  id: v.id("loans"),
  status: loanStatusValidator,
  toolName: v.string(),
  toolCategory: categoryValidator,
  lenderName: v.string(),
  borrowerName: v.string(),
  activity: v.array(activityValidator),
})

type LoanView = Infer<typeof loanViewValidator>

const UNKNOWN_NAME = "Unknown"

async function listActivity(ctx: QueryCtx, loan: Doc<"loans">) {
  const notifications = await ctx.db
    .query("notifications")
    .withIndex("by_loan", (q) => q.eq("loanId", loan._id))
    .order("desc")
    .take(MAX_ACTIVITY_PER_LOAN)
  const reminders = await ctx.db
    .query("reminders")
    .withIndex("by_loan_and_date", (q) => q.eq("loanId", loan._id))
    .order("desc")
    .take(MAX_ACTIVITY_PER_LOAN)

  const activity: LoanView["activity"] = [
    ...notifications.map((notification) => ({
      type: "notification" as const,
      id: notification._id,
      kind: notification.kind,
      state: notification.state,
      attempts: notification.attempts,
      at: notification.deliveredAt ?? notification._creationTime,
    })),
    ...reminders.map((reminder) => ({
      type: "reminder" as const,
      id: reminder._id,
      status: reminder.status,
      at: reminder._creationTime,
    })),
  ]
  return activity.sort((a, b) => b.at - a.at)
}

export async function toLoanView(
  ctx: QueryCtx,
  loan: Doc<"loans">
): Promise<LoanView> {
  const [tool, lender, borrower, activity] = await Promise.all([
    ctx.db.get("tools", loan.toolId),
    ctx.db.get("users", loan.lenderId),
    ctx.db.get("users", loan.borrowerId),
    listActivity(ctx, loan),
  ])
  return {
    id: loan._id,
    status: loan.status,
    startDate: loan.startDate,
    endDate: loan.endDate,
    toolName: tool?.name ?? UNKNOWN_NAME,
    toolCategory: tool?.category ?? "other",
    lenderName: lender?.name ?? UNKNOWN_NAME,
    borrowerName: borrower?.name ?? UNKNOWN_NAME,
    activity,
  }
}
