import { v } from "convex/values"

import { DEMO_LOAN_DAYS, MS_PER_DAY } from "./constants"
import { internalMutation } from "./_generated/server"
import { toIsoDate } from "./model/dates"
import {
  DEMO_BORROWER_EMAIL,
  findDemoNeighbor,
  scheduleDemoReturn,
} from "./model/demo"
import {
  approveLoan,
  changeLoanStatus,
  createLoan,
  isRangeFree,
} from "./model/loans"

// Demo neighbors come from the seed. They follow the same rules as members, so
// one person can try both sides of a loan.
export const answerRequest = internalMutation({
  args: { loanId: v.id("loans") },
  returns: v.null(),
  handler: async (ctx, { loanId }) => {
    const loan = await ctx.db.get("loans", loanId)
    if (loan?.status !== "pending") return null

    const today = toIsoDate(Date.now())
    const canLend =
      loan.endDate >= today &&
      (await isRangeFree(ctx, loan.toolId, loan, today))
    if (canLend) {
      await approveLoan(ctx, loan)
      await scheduleDemoReturn(ctx, loan)
    } else {
      await changeLoanStatus(ctx, loan, "declined")
    }
    return null
  },
})

export const confirmReturn = internalMutation({
  args: { loanId: v.id("loans") },
  returns: v.null(),
  handler: async (ctx, { loanId }) => {
    const loan = await ctx.db.get("loans", loanId)
    if (loan?.status === "approved") {
      await changeLoanStatus(ctx, loan, "returned")
    }
    return null
  },
})

export const requestTool = internalMutation({
  args: { toolId: v.id("tools") },
  returns: v.null(),
  handler: async (ctx, { toolId }) => {
    const borrower = await findDemoNeighbor(ctx, DEMO_BORROWER_EMAIL)
    const tool = await ctx.db.get("tools", toolId)
    if (!borrower || !tool || tool.isArchived) return null

    const tomorrow = Date.now() + MS_PER_DAY
    await createLoan(ctx, tool, borrower, {
      startDate: toIsoDate(tomorrow),
      endDate: toIsoDate(tomorrow + DEMO_LOAN_DAYS * MS_PER_DAY),
    })
    return null
  },
})
