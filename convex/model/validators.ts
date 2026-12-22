import { v } from "convex/values"

import { LOAN_STATUSES, TOOL_CATEGORIES, TOOL_CONDITIONS } from "../constants"

export const roleValidator = v.union(v.literal("user"), v.literal("admin"))

export const categoryValidator = v.union(
  ...TOOL_CATEGORIES.map((category) => v.literal(category))
)

export const conditionValidator = v.union(
  ...TOOL_CONDITIONS.map((condition) => v.literal(condition))
)

export const loanStatusValidator = v.union(
  ...LOAN_STATUSES.map((status) => v.literal(status))
)

export const notificationKindValidator = v.union(
  v.literal("loan_requested"),
  v.literal("loan_approved"),
  v.literal("loan_declined"),
  v.literal("loan_returned")
)

export const notificationStateValidator = v.union(
  v.literal("pending"),
  v.literal("delivered"),
  v.literal("failed")
)

export const reminderStatusValidator = v.union(
  v.literal("sent"),
  v.literal("failed")
)

export const toolFields = {
  name: v.string(),
  category: categoryValidator,
  condition: conditionValidator,
  description: v.string(),
}

export const dateRangeFields = {
  startDate: v.string(),
  endDate: v.string(),
}
