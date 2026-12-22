import { v } from "convex/values"

import { MAX_ROWS_PER_QUERY } from "./constants"
import type { Id } from "./_generated/dataModel"
import {
  internalMutation,
  internalQuery,
  type QueryCtx,
} from "./_generated/server"
import { daysBetween } from "./model/dates"
import { reminderStatusValidator } from "./model/validators"

const overdueLoanValidator = v.object({
  loanId: v.id("loans"),
  reminderDate: v.string(),
  toolName: v.string(),
  endDate: v.string(),
  daysOverdue: v.number(),
  borrower: v.object({ name: v.string(), email: v.string() }),
})

function findReminder(
  ctx: QueryCtx,
  loanId: Id<"loans">,
  reminderDate: string
) {
  return ctx.db
    .query("reminders")
    .withIndex("by_loan_and_date", (q) =>
      q.eq("loanId", loanId).eq("reminderDate", reminderDate)
    )
    .unique()
}

export const listOverdue = internalQuery({
  args: { today: v.string() },
  returns: v.array(overdueLoanValidator),
  handler: async (ctx, { today }) => {
    const loans = await ctx.db
      .query("loans")
      .withIndex("by_status_and_end_date", (q) =>
        q.eq("status", "approved").lt("endDate", today)
      )
      .take(MAX_ROWS_PER_QUERY)

    const dueReminders = await Promise.all(
      loans.map(async (loan) => {
        const [reminder, tool, borrower] = await Promise.all([
          findReminder(ctx, loan._id, today),
          ctx.db.get("tools", loan.toolId),
          ctx.db.get("users", loan.borrowerId),
        ])
        if (reminder?.status === "sent" || !tool || !borrower) return null
        return {
          loanId: loan._id,
          reminderDate: today,
          toolName: tool.name,
          endDate: loan.endDate,
          daysOverdue: daysBetween(loan.endDate, today),
          borrower: { name: borrower.name, email: borrower.email },
        }
      })
    )
    return dueReminders.filter((reminder) => reminder !== null)
  },
})

export const record = internalMutation({
  args: {
    loanId: v.string(),
    reminderDate: v.string(),
    status: reminderStatusValidator,
  },
  returns: v.union(
    v.literal("recorded"),
    v.literal("duplicate"),
    v.literal("unknown_loan")
  ),
  handler: async (ctx, { loanId: rawLoanId, reminderDate, status }) => {
    const loanId = ctx.db.normalizeId("loans", rawLoanId)
    if (!loanId || !(await ctx.db.get("loans", loanId))) return "unknown_loan"

    const existing = await findReminder(ctx, loanId, reminderDate)
    if (!existing) {
      await ctx.db.insert("reminders", { loanId, reminderDate, status })
      return "recorded"
    }
    if (existing.status === "failed" && status === "sent") {
      await ctx.db.patch("reminders", existing._id, { status })
      return "recorded"
    }
    return "duplicate"
  },
})
