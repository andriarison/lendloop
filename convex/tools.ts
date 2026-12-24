import { v } from "convex/values"

import { MAX_ROWS_PER_QUERY } from "./constants"
import type { Doc } from "./_generated/dataModel"
import { mutation, query, type QueryCtx } from "./_generated/server"
import { requireUser } from "./model/auth"
import { scheduleDemoRequest } from "./model/demo"
import { findOpenLoanStatus, listBookedRanges } from "./model/loans"
import {
  archiveTool,
  assertCanEdit,
  assertCanRemove,
  parseToolInput,
  requireActiveTool,
} from "./model/tools"
import {
  categoryValidator,
  dateRangeFields,
  toolFields,
} from "./model/validators"

const toolViewValidator = v.object({
  ...toolFields,
  id: v.id("tools"),
  ownerName: v.string(),
  isTrustedLender: v.boolean(),
  isMine: v.boolean(),
  isAvailable: v.boolean(),
  bookedRanges: v.array(v.object(dateRangeFields)),
  myLoanStatus: v.union(v.literal("pending"), v.literal("approved"), v.null()),
})

async function describeAvailability(
  ctx: QueryCtx,
  tool: Doc<"tools">,
  today: string
) {
  const bookedRanges = await listBookedRanges(ctx, tool._id, today)
  const isAvailable = !bookedRanges.some(
    ({ startDate, endDate }) => startDate <= today && today <= endDate
  )
  return { bookedRanges, isAvailable }
}

async function toToolView(
  ctx: QueryCtx,
  tool: Doc<"tools">,
  user: Doc<"users">,
  today: string
) {
  const owner = await ctx.db.get("users", tool.ownerId)
  return {
    id: tool._id,
    name: tool.name,
    category: tool.category,
    condition: tool.condition,
    description: tool.description,
    ownerName: owner?.name ?? "Unknown",
    isTrustedLender: owner?.isTrustedLender ?? false,
    isMine: tool.ownerId === user._id,
    myLoanStatus: await findOpenLoanStatus(ctx, tool._id, user._id),
    ...(await describeAvailability(ctx, tool, today)),
  }
}

export const listPublic = query({
  args: { today: v.string() },
  returns: v.array(v.object({ name: v.string(), category: categoryValidator })),
  handler: async (ctx, { today }) => {
    const tools = await ctx.db
      .query("tools")
      .withIndex("by_archived_and_category", (q) => q.eq("isArchived", false))
      .take(MAX_ROWS_PER_QUERY)
    const described = await Promise.all(
      tools.map(async (tool) => {
        const { isAvailable } = await describeAvailability(ctx, tool, today)
        return isAvailable ? { name: tool.name, category: tool.category } : null
      })
    )
    return described.filter((tool) => tool !== null)
  },
})

export const list = query({
  args: { today: v.string(), category: v.optional(categoryValidator) },
  returns: v.array(toolViewValidator),
  handler: async (ctx, { today, category }) => {
    const user = await requireUser(ctx)
    const tools = await ctx.db
      .query("tools")
      .withIndex("by_archived_and_category", (q) => {
        const active = q.eq("isArchived", false)
        return category ? active.eq("category", category) : active
      })
      .order("desc")
      .take(MAX_ROWS_PER_QUERY)
    return await Promise.all(
      tools.map((tool) => toToolView(ctx, tool, user, today))
    )
  },
})

export const listMine = query({
  args: { today: v.string() },
  returns: v.array(toolViewValidator),
  handler: async (ctx, { today }) => {
    const user = await requireUser(ctx)
    const tools = await ctx.db
      .query("tools")
      .withIndex("by_owner_and_archived", (q) =>
        q.eq("ownerId", user._id).eq("isArchived", false)
      )
      .order("desc")
      .take(MAX_ROWS_PER_QUERY)
    return await Promise.all(
      tools.map((tool) => toToolView(ctx, tool, user, today))
    )
  },
})

export const create = mutation({
  args: toolFields,
  returns: v.id("tools"),
  handler: async (ctx, input) => {
    const user = await requireUser(ctx)
    const toolId = await ctx.db.insert("tools", {
      ...parseToolInput(input),
      ownerId: user._id,
      isArchived: false,
    })
    await scheduleDemoRequest(ctx, toolId)
    return toolId
  },
})

export const update = mutation({
  args: { ...toolFields, toolId: v.id("tools") },
  returns: v.null(),
  handler: async (ctx, { toolId, ...input }) => {
    const user = await requireUser(ctx)
    const tool = await requireActiveTool(ctx, toolId)
    assertCanEdit(user, tool)
    await ctx.db.patch("tools", toolId, parseToolInput(input))
    return null
  },
})

export const remove = mutation({
  args: { toolId: v.id("tools") },
  returns: v.null(),
  handler: async (ctx, { toolId }) => {
    const user = await requireUser(ctx)
    const tool = await requireActiveTool(ctx, toolId)
    assertCanRemove(user, tool)
    await archiveTool(ctx, tool)
    return null
  },
})
