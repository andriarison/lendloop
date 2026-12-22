import type { Infer } from "convex/values"

import {
  MAX_ROWS_PER_QUERY,
  TOOL_DESCRIPTION_MAX_LENGTH,
  TOOL_NAME_MAX_LENGTH,
} from "../constants"
import type { Doc, Id } from "../_generated/dataModel"
import type { MutationCtx, QueryCtx } from "../_generated/server"
import { fail } from "./errors"
import { changeLoanStatus } from "./loans"
import type { categoryValidator, conditionValidator } from "./validators"

type ToolInput = {
  name: string
  category: Infer<typeof categoryValidator>
  condition: Infer<typeof conditionValidator>
  description: string
}

export async function requireActiveTool(
  ctx: QueryCtx,
  toolId: Id<"tools">
): Promise<Doc<"tools">> {
  const tool = await ctx.db.get("tools", toolId)
  if (!tool || tool.isArchived) {
    fail("NOT_FOUND", "This tool is no longer listed.")
  }
  return tool
}

export function assertCanEdit(user: Doc<"users">, tool: Doc<"tools">): void {
  if (tool.ownerId !== user._id) {
    fail("FORBIDDEN", "You can only edit your own tools.")
  }
}

export function assertCanRemove(user: Doc<"users">, tool: Doc<"tools">): void {
  if (tool.ownerId !== user._id && user.role !== "admin") {
    fail("FORBIDDEN", "You can only remove your own tools.")
  }
}

export function parseToolInput(input: ToolInput): ToolInput {
  const name = input.name.trim()
  const description = input.description.trim()

  if (name.length === 0 || name.length > TOOL_NAME_MAX_LENGTH) {
    fail(
      "INVALID_INPUT",
      `Enter a name of 1 to ${TOOL_NAME_MAX_LENGTH} characters.`
    )
  }
  if (description.length > TOOL_DESCRIPTION_MAX_LENGTH) {
    fail(
      "INVALID_INPUT",
      `Keep the description under ${TOOL_DESCRIPTION_MAX_LENGTH} characters.`
    )
  }
  return { ...input, name, description }
}

export async function archiveTool(
  ctx: MutationCtx,
  tool: Doc<"tools">
): Promise<void> {
  await ctx.db.patch("tools", tool._id, { isArchived: true })

  const pendingLoans = await ctx.db
    .query("loans")
    .withIndex("by_tool_and_status", (q) =>
      q.eq("toolId", tool._id).eq("status", "pending")
    )
    .take(MAX_ROWS_PER_QUERY)

  for (const loan of pendingLoans) {
    await changeLoanStatus(ctx, loan, "declined")
  }
}
