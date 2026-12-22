import { v } from "convex/values"

import { MAX_ROWS_PER_QUERY } from "./constants"
import { mutation, query } from "./_generated/server"
import { requireAdmin, requireUser } from "./model/auth"
import { toIsoDate } from "./model/dates"
import { fail } from "./model/errors"
import {
  assertNotAlreadyRequested,
  assertRangeIsFree,
  assertValidRange,
  changeLoanStatus,
  requireLenderLoan,
} from "./model/loans"
import { loanViewValidator, toLoanView } from "./model/loanViews"
import { enqueueNotification } from "./model/notifications"
import { requireActiveTool } from "./model/tools"
import { dateRangeFields } from "./model/validators"

export const request = mutation({
  args: { ...dateRangeFields, toolId: v.id("tools") },
  returns: v.id("loans"),
  handler: async (ctx, { toolId, startDate, endDate }) => {
    const borrower = await requireUser(ctx)
    const tool = await requireActiveTool(ctx, toolId)
    if (tool.ownerId === borrower._id) {
      fail("FORBIDDEN", "You cannot borrow your own tool.")
    }

    const today = toIsoDate(Date.now())
    const range = { startDate, endDate }
    assertValidRange(range, today)
    await assertRangeIsFree(ctx, toolId, range, today)
    await assertNotAlreadyRequested(ctx, toolId, borrower._id, range)

    const loanId = await ctx.db.insert("loans", {
      ...range,
      toolId,
      lenderId: tool.ownerId,
      borrowerId: borrower._id,
      status: "pending",
    })
    await enqueueNotification(ctx, {
      loanId,
      recipientId: tool.ownerId,
      kind: "loan_requested",
    })
    return loanId
  },
})

export const approve = mutation({
  args: { loanId: v.id("loans") },
  returns: v.null(),
  handler: async (ctx, { loanId }) => {
    const user = await requireUser(ctx)
    const loan = await requireLenderLoan(ctx, user, loanId)
    const today = toIsoDate(Date.now())
    if (loan.status === "pending") {
      if (loan.endDate < today) {
        fail("CONFLICT", "These dates have passed. Decline the request.")
      }
      await assertRangeIsFree(ctx, loan.toolId, loan, today)
    }
    await changeLoanStatus(ctx, loan, "approved")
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
