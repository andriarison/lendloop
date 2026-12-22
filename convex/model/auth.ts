import type { UserIdentity } from "convex/server"

import type { Doc } from "../_generated/dataModel"
import type { QueryCtx } from "../_generated/server"
import { fail } from "./errors"

export async function requireIdentity(ctx: QueryCtx): Promise<UserIdentity> {
  const identity = await ctx.auth.getUserIdentity()
  return identity ?? fail("UNAUTHENTICATED", "Sign in to continue.")
}

export async function findCurrentUser(
  ctx: QueryCtx
): Promise<Doc<"users"> | null> {
  const identity = await ctx.auth.getUserIdentity()
  if (!identity) return null

  return await ctx.db
    .query("users")
    .withIndex("by_token_identifier", (q) =>
      q.eq("tokenIdentifier", identity.tokenIdentifier)
    )
    .unique()
}

export async function requireUser(ctx: QueryCtx): Promise<Doc<"users">> {
  const user = await findCurrentUser(ctx)
  return user ?? fail("UNAUTHENTICATED", "Sign in to continue.")
}

export async function requireAdmin(ctx: QueryCtx): Promise<Doc<"users">> {
  const user = await requireUser(ctx)
  if (user.role !== "admin") {
    fail("FORBIDDEN", "Only an admin can do this.")
  }
  return user
}
