import { v } from "convex/values"

import { internalMutation, type MutationCtx } from "./_generated/server"
import { MS_PER_DAY } from "./constants"
import type { Id } from "./_generated/dataModel"
import { toIsoDate } from "./model/dates"
import { fail } from "./model/errors"

const SEED_ISSUER = "seed"
const OVERDUE_LOAN_START_DAYS_AGO = 9
const OVERDUE_LOAN_END_DAYS_AGO = 2

const SEED_LENDERS = [
  {
    name: "Mia Laurent",
    email: "mia@example.com",
    isTrustedLender: true,
    tools: [
      {
        name: "Cordless drill",
        category: "power_tools",
        condition: "like_new",
        description: "18 V, two batteries and a set of wood bits.",
      },
      {
        name: "Orbital sander",
        category: "power_tools",
        condition: "good",
        description: "Takes 125 mm discs. A few spare discs are included.",
      },
      {
        name: "Pasta machine",
        category: "kitchen",
        condition: "good",
        description: "Hand crank, seven thickness settings.",
      },
    ],
  },
  {
    name: "Noah Kim",
    email: "noah@example.com",
    isTrustedLender: false,
    tools: [
      {
        name: "Hedge trimmer",
        category: "garden",
        condition: "good",
        description: "Corded, 55 cm blade. Bring an extension lead.",
      },
      {
        name: "Two-person tent",
        category: "camping",
        condition: "fair",
        description: "Waterproof. One pole has a repair sleeve.",
      },
      {
        name: "Socket wrench set",
        category: "hand_tools",
        condition: "like_new",
        description: "Metric sockets from 8 to 24 mm.",
      },
    ],
  },
] as const

type SeedLender = (typeof SEED_LENDERS)[number]

async function seedLender(ctx: MutationCtx, lender: SeedLender) {
  const { tools, ...profile } = lender
  const tokenIdentifier = `${SEED_ISSUER}|${profile.email}`
  const existing = await ctx.db
    .query("users")
    .withIndex("by_token_identifier", (q) =>
      q.eq("tokenIdentifier", tokenIdentifier)
    )
    .unique()
  if (existing) return

  const ownerId = await ctx.db.insert("users", {
    ...profile,
    tokenIdentifier,
    role: "user",
  })
  for (const tool of tools) {
    await ctx.db.insert("tools", { ...tool, ownerId, isArchived: false })
  }
}

async function seedOverdueLoan(ctx: MutationCtx, borrowerId: Id<"users">) {
  const lender = await ctx.db
    .query("users")
    .withIndex("by_email", (q) => q.eq("email", SEED_LENDERS[0].email))
    .first()
  if (!lender) return

  const tool = await ctx.db
    .query("tools")
    .withIndex("by_owner_and_archived", (q) =>
      q.eq("ownerId", lender._id).eq("isArchived", false)
    )
    .first()
  if (!tool) return

  const currentLoan = await ctx.db
    .query("loans")
    .withIndex("by_tool_and_status", (q) =>
      q.eq("toolId", tool._id).eq("status", "approved")
    )
    .first()
  if (currentLoan) return

  await ctx.db.insert("loans", {
    toolId: tool._id,
    lenderId: lender._id,
    borrowerId,
    status: "approved",
    startDate: toIsoDate(Date.now() - OVERDUE_LOAN_START_DAYS_AGO * MS_PER_DAY),
    endDate: toIsoDate(Date.now() - OVERDUE_LOAN_END_DAYS_AGO * MS_PER_DAY),
  })
}

export const run = internalMutation({
  args: { overdueBorrowerEmail: v.optional(v.string()) },
  returns: v.null(),
  handler: async (ctx, { overdueBorrowerEmail }) => {
    for (const lender of SEED_LENDERS) await seedLender(ctx, lender)
    if (!overdueBorrowerEmail) return null

    const borrower = await ctx.db
      .query("users")
      .withIndex("by_email", (q) => q.eq("email", overdueBorrowerEmail))
      .unique()
    if (!borrower) {
      fail("NOT_FOUND", "Sign in with this account once, then retry.")
    }
    await seedOverdueLoan(ctx, borrower._id)
    return null
  },
})
