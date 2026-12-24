import type { Infer } from "convex/values"

import { MAX_ROWS_PER_QUERY } from "../constants"
import type { Doc, Id } from "../_generated/dataModel"
import type { MutationCtx, QueryCtx } from "../_generated/server"
import { type DateRange, isIsoDate, rangesOverlap, toIsoDate } from "./dates"
import { fail } from "./errors"
import { enqueueNotification } from "./notifications"
import type { loanStatusValidator } from "./validators"

type LoanStatus = Infer<typeof loanStatusValidator>

const ALLOWED_TRANSITIONS: Record<LoanStatus, readonly LoanStatus[]> = {
  pending: ["approved", "declined"],
  approved: ["returned"],
  declined: [],
  returned: [],
}

const NOTIFICATION_BY_STATUS = {
  approved: "loan_approved",
  declined: "loan_declined",
  returned: "loan_returned",
} as const

export async function requireLenderLoan(
  ctx: QueryCtx,
  user: Doc<"users">,
  loanId: Id<"loans">
): Promise<Doc<"loans">> {
  const loan = await ctx.db.get("loans", loanId)
  if (!loan) fail("NOT_FOUND", "This request no longer exists.")
  if (loan.lenderId !== user._id) {
    fail("FORBIDDEN", "You can only manage requests for your own tools.")
  }
  return loan
}

function assertValidRange(range: DateRange, today: string): void {
  if (!isIsoDate(range.startDate) || !isIsoDate(range.endDate)) {
    fail("INVALID_INPUT", "Choose a valid start and end date.")
  }
  if (range.startDate < today) {
    fail("INVALID_INPUT", "Choose a start date from today onwards.")
  }
  if (range.endDate < range.startDate) {
    fail("INVALID_INPUT", "Choose an end date on or after the start date.")
  }
}

export async function listBookedRanges(
  ctx: QueryCtx,
  toolId: Id<"tools">,
  today: string
): Promise<DateRange[]> {
  const loans = await ctx.db
    .query("loans")
    .withIndex("by_tool_and_status", (q) =>
      q.eq("toolId", toolId).eq("status", "approved")
    )
    .take(MAX_ROWS_PER_QUERY)

  // An approved loan past its end date still holds the tool until it is returned.
  return loans.map(({ startDate, endDate }) => ({
    startDate,
    endDate: endDate < today ? today : endDate,
  }))
}

export async function isRangeFree(
  ctx: QueryCtx,
  toolId: Id<"tools">,
  range: DateRange,
  today: string
): Promise<boolean> {
  const bookedRanges = await listBookedRanges(ctx, toolId, today)
  return !bookedRanges.some((booked) => rangesOverlap(booked, range))
}

async function assertRangeIsFree(
  ...args: Parameters<typeof isRangeFree>
): Promise<void> {
  if (!(await isRangeFree(...args))) {
    fail("CONFLICT", "This tool is already booked for those dates.")
  }
}

const OPEN_STATUSES = ["approved", "pending"] as const

export async function findOpenLoanStatus(
  ctx: QueryCtx,
  toolId: Id<"tools">,
  borrowerId: Id<"users">
): Promise<(typeof OPEN_STATUSES)[number] | null> {
  for (const status of OPEN_STATUSES) {
    const loans = await ctx.db
      .query("loans")
      .withIndex("by_tool_and_status", (q) =>
        q.eq("toolId", toolId).eq("status", status)
      )
      .take(MAX_ROWS_PER_QUERY)
    if (loans.some((loan) => loan.borrowerId === borrowerId)) return status
  }
  return null
}

async function assertNotAlreadyRequested(
  ctx: QueryCtx,
  toolId: Id<"tools">,
  borrowerId: Id<"users">,
  range: DateRange
): Promise<void> {
  const pendingLoans = await ctx.db
    .query("loans")
    .withIndex("by_tool_and_status", (q) =>
      q.eq("toolId", toolId).eq("status", "pending")
    )
    .take(MAX_ROWS_PER_QUERY)
  const isRepeated = pendingLoans.some(
    (loan) => loan.borrowerId === borrowerId && rangesOverlap(loan, range)
  )
  if (isRepeated) {
    fail("CONFLICT", "You already asked for this tool on those dates.")
  }
}

export async function changeLoanStatus(
  ctx: MutationCtx,
  loan: Doc<"loans">,
  nextStatus: keyof typeof NOTIFICATION_BY_STATUS
): Promise<void> {
  if (!ALLOWED_TRANSITIONS[loan.status].includes(nextStatus)) {
    fail("CONFLICT", `A ${loan.status} loan cannot become ${nextStatus}.`)
  }
  await ctx.db.patch("loans", loan._id, { status: nextStatus })
  await enqueueNotification(ctx, {
    loanId: loan._id,
    recipientId: loan.borrowerId,
    kind: NOTIFICATION_BY_STATUS[nextStatus],
  })
}

export async function createLoan(
  ctx: MutationCtx,
  tool: Doc<"tools">,
  borrower: Doc<"users">,
  range: DateRange
): Promise<Id<"loans">> {
  if (tool.ownerId === borrower._id) {
    fail("FORBIDDEN", "You cannot borrow your own tool.")
  }
  const today = toIsoDate(Date.now())
  assertValidRange(range, today)
  await assertRangeIsFree(ctx, tool._id, range, today)
  await assertNotAlreadyRequested(ctx, tool._id, borrower._id, range)

  const loanId = await ctx.db.insert("loans", {
    ...range,
    toolId: tool._id,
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
}

export async function approveLoan(
  ctx: MutationCtx,
  loan: Doc<"loans">
): Promise<void> {
  const today = toIsoDate(Date.now())
  if (loan.status === "pending") {
    if (loan.endDate < today) {
      fail("CONFLICT", "These dates have passed. Decline the request.")
    }
    await assertRangeIsFree(ctx, loan.toolId, loan, today)
  }
  await changeLoanStatus(ctx, loan, "approved")
}
