import { defineSchema, defineTable } from "convex/server"
import { v } from "convex/values"

import {
  dateRangeFields,
  loanStatusValidator,
  notificationKindValidator,
  notificationStateValidator,
  reminderStatusValidator,
  roleValidator,
  toolFields,
} from "./model/validators"

export default defineSchema({
  users: defineTable({
    tokenIdentifier: v.string(),
    name: v.string(),
    email: v.string(),
    role: roleValidator,
    isTrustedLender: v.boolean(),
  })
    .index("by_token_identifier", ["tokenIdentifier"])
    .index("by_email", ["email"]),

  tools: defineTable({
    ...toolFields,
    ownerId: v.id("users"),
    isArchived: v.boolean(),
  })
    .index("by_owner_and_archived", ["ownerId", "isArchived"])
    .index("by_archived_and_category", ["isArchived", "category"]),

  loans: defineTable({
    ...dateRangeFields,
    toolId: v.id("tools"),
    lenderId: v.id("users"),
    borrowerId: v.id("users"),
    status: loanStatusValidator,
  })
    .index("by_tool_and_status", ["toolId", "status"])
    .index("by_lender", ["lenderId"])
    .index("by_borrower", ["borrowerId"])
    .index("by_status_and_end_date", ["status", "endDate"]),

  notifications: defineTable({
    loanId: v.id("loans"),
    recipientId: v.id("users"),
    kind: notificationKindValidator,
    state: notificationStateValidator,
    attempts: v.number(),
    lastError: v.union(v.string(), v.null()),
    deliveredAt: v.union(v.number(), v.null()),
  })
    .index("by_loan", ["loanId"])
    .index("by_state", ["state"]),

  reminders: defineTable({
    loanId: v.id("loans"),
    reminderDate: v.string(),
    status: reminderStatusValidator,
  }).index("by_loan_and_date", ["loanId", "reminderDate"]),
})
