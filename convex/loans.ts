import { v } from "convex/values"

import { MAX_ROWS_PER_QUERY } from "./constants"
import { mutation, query } from "./_generated/server"
import { requireAdmin, requireUser } from "./model/auth"
import { scheduleDemoAnswer } from "./model/demo"
import {
  approveLoan,
  changeLoanStatus,
  createLoan,
  requireLenderLoan,
} from "./model/loans"
import { loanViewValidator, toLoanView } from "./model/loanViews"
import { requireActiveTool } from "./model/tools"
import { dateRangeFields } from "./model/validators"

export const request = mutation({
  args: { ...dateRangeFields, toolId: v.id("tools") },
  returns: v.id("loans"),
  handler: async (ctx, { toolId, startDate, endDate }) => {
    const borrower = await requireUser(ctx)
    const tool = await requireActiveTool(ctx, toolId)
    const loanId = await createLoan(ctx, tool, borrower, { startDate, endDate })
    await scheduleDemoAnswer(ctx, tool, loanId)
    return loanId
  },
})

export const approve = mutation({
  args: { loanId: v.id("loans") },
  returns: v.null(),
  handler: async (ctx, { loanId }) => {
    const user = await requireUser(ctx)
    const loan = await requireLenderLoan(ctx, user, loanId)
    await approveLoan(ctx, loan)
    return null
  },
})

export const decline = mutation({
  args: { loanId: v.id("loans") },
  returns: v.null(),
  handler: async (ctx, { loanId }) => {
    const user = await requireUser(ctx)
    const loan = await requireLenderLoan(ctx, user, loanId)
    await changeLoanStatus(ctx, loan, "declined")
    return null
  },
})

export const markReturned = mutation({
  args: { loanId: v.id("loans") },
  returns: v.null(),
  handler: async (ctx, { loanId }) => {
    const user = await requireUser(ctx)
    const loan = await requireLenderLoan(ctx, user, loanId)
    await changeLoanStatus(ctx, loan, "returned")
    return null
  },
})

export const listMine = query({
  args: {},
  returns: v.array(loanViewValidator),
  handler: async (ctx) => {
    const user = await requireUser(ctx)
    const loans = await ctx.db
      .query("loans")
      .withIndex("by_borrower", (q) => q.eq("borrowerId", user._id))
      .order("desc")
      .take(MAX_ROWS_PER_QUERY)
    return await Promise.all(loans.map((loan) => toLoanView(ctx, loan)))
  },
})

export const listIncoming = query({
  args: {},
  returns: v.array(loanViewValidator),
  handler: async (ctx) => {
    const user = await requireUser(ctx)
    const loans = await ctx.db
      .query("loans")
      .withIndex("by_lender", (q) => q.eq("lenderId", user._id))
      .order("desc")
      .take(MAX_ROWS_PER_QUERY)
    return await Promise.all(loans.map((loan) => toLoanView(ctx, loan)))
  },
})

export const listAll = query({
  args: {},
  returns: v.array(loanViewValidator),
  handler: async (ctx) => {
    await requireAdmin(ctx)
    const loans = await ctx.db
      .query("loans")
      .order("desc")
      .take(MAX_ROWS_PER_QUERY)
    return await Promise.all(loans.map((loan) => toLoanView(ctx, loan)))
  },
})
