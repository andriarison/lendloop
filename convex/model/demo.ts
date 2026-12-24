import {
  DEMO_ANSWER_DELAY_MS,
  DEMO_REQUEST_DELAY_MS,
  MS_PER_DAY,
} from "../constants"
import { internal } from "../_generated/api"
import type { Doc, Id } from "../_generated/dataModel"
import type { MutationCtx, QueryCtx } from "../_generated/server"

// Clerk identities start with an https issuer, so no member can match this.
const DEMO_ISSUER = "seed"

export const DEMO_BORROWER_EMAIL = "noah@example.com"

export function getDemoToken(email: string): string {
  return `${DEMO_ISSUER}|${email}`
}

function isDemoNeighbor(user: Doc<"users">): boolean {
  return user.tokenIdentifier === getDemoToken(user.email)
}

export async function findDemoNeighbor(
  ctx: QueryCtx,
  email: string
): Promise<Doc<"users"> | null> {
  return await ctx.db
    .query("users")
    .withIndex("by_token_identifier", (q) =>
      q.eq("tokenIdentifier", getDemoToken(email))
    )
    .unique()
}

export async function scheduleDemoAnswer(
  ctx: MutationCtx,
  tool: Doc<"tools">,
  loanId: Id<"loans">
): Promise<void> {
  const lender = await ctx.db.get("users", tool.ownerId)
  if (!lender || !isDemoNeighbor(lender)) return

  await ctx.scheduler.runAfter(
    DEMO_ANSWER_DELAY_MS,
    internal.demo.answerRequest,
    { loanId }
  )
}

export async function scheduleDemoReturn(
  ctx: MutationCtx,
  loan: Doc<"loans">
): Promise<void> {
  await ctx.scheduler.runAt(
    Date.parse(loan.endDate) + MS_PER_DAY,
    internal.demo.confirmReturn,
    { loanId: loan._id }
  )
}

export async function scheduleDemoRequest(
  ctx: MutationCtx,
  toolId: Id<"tools">
): Promise<void> {
  const borrower = await findDemoNeighbor(ctx, DEMO_BORROWER_EMAIL)
  if (!borrower) return

  await ctx.scheduler.runAfter(
    DEMO_REQUEST_DELAY_MS,
    internal.demo.requestTool,
    { toolId }
  )
}
