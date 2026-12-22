import { v } from "convex/values"

import { MAX_ROWS_PER_QUERY } from "./constants"
import { internalMutation, mutation, query } from "./_generated/server"
import { findCurrentUser, requireAdmin, requireIdentity } from "./model/auth"
import { fail } from "./model/errors"
import { roleValidator } from "./model/validators"

const DEFAULT_NAME = "Neighbour"

export const current = query({
  args: {},
  returns: v.union(
    v.object({ name: v.string(), role: roleValidator }),
    v.null()
  ),
  handler: async (ctx) => {
    const user = await findCurrentUser(ctx)
    return user ? { name: user.name, role: user.role } : null
  },
})

export const ensureCurrent = mutation({
  args: {},
  returns: v.null(),
  handler: async (ctx) => {
    const identity = await requireIdentity(ctx)
    const email = identity.email
    if (!email) fail("INVALID_INPUT", "Add an email address to your account.")

    const profile = { name: identity.name?.trim() || DEFAULT_NAME, email }
    const user = await findCurrentUser(ctx)

    if (!user) {
      await ctx.db.insert("users", {
        ...profile,
        tokenIdentifier: identity.tokenIdentifier,
        role: "user",
        isTrustedLender: false,
      })
    } else if (user.name !== profile.name || user.email !== profile.email) {
      await ctx.db.patch("users", user._id, profile)
    }
    return null
  },
})

export const listLenders = query({
  args: {},
  returns: v.array(
    v.object({
      id: v.id("users"),
      name: v.string(),
      isTrustedLender: v.boolean(),
    })
  ),
  handler: async (ctx) => {
    await requireAdmin(ctx)
    const users = await ctx.db.query("users").take(MAX_ROWS_PER_QUERY)
    const lenders = await Promise.all(
      users.map(async (user) => {
        const tool = await ctx.db
          .query("tools")
          .withIndex("by_owner_and_archived", (q) =>
            q.eq("ownerId", user._id).eq("isArchived", false)
          )
          .first()
        return tool ? user : null
      })
    )
    return lenders
      .filter((user) => user !== null)
      .map(({ _id, name, isTrustedLender }) => ({
        id: _id,
        name,
        isTrustedLender,
      }))
  },
})

export const setTrustedLender = mutation({
  args: { userId: v.id("users"), isTrustedLender: v.boolean() },
  returns: v.null(),
  handler: async (ctx, { userId, isTrustedLender }) => {
    await requireAdmin(ctx)
    const user = await ctx.db.get("users", userId)
    if (!user) fail("NOT_FOUND", "This lender no longer exists.")
    await ctx.db.patch("users", userId, { isTrustedLender })
    return null
  },
})

export const setRole = internalMutation({
  args: { email: v.string(), role: roleValidator },
  returns: v.null(),
  handler: async (ctx, { email, role }) => {
    const user = await ctx.db
      .query("users")
      .withIndex("by_email", (q) => q.eq("email", email))
      .unique()
    if (!user) fail("NOT_FOUND", "Sign in with this account once, then retry.")
    await ctx.db.patch("users", user._id, { role })
    return null
  },
})
