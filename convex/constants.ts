export const TOOL_CATEGORIES = [
  "power_tools",
  "hand_tools",
  "garden",
  "kitchen",
  "camping",
  "other",
] as const

export type ToolCategory = (typeof TOOL_CATEGORIES)[number]

export const TOOL_CONDITIONS = ["like_new", "good", "fair"] as const

export const LOAN_STATUSES = [
  "pending",
  "approved",
  "declined",
  "returned",
] as const

export const TOOL_NAME_MAX_LENGTH = 80
export const TOOL_DESCRIPTION_MAX_LENGTH = 500

export const MAX_ROWS_PER_QUERY = 200
export const MAX_ACTIVITY_PER_LOAN = 20

const MS_PER_MINUTE = 60_000
export const MS_PER_SECOND = 1000
export const MS_PER_DAY = 86_400_000

export const DEMO_ANSWER_DELAY_MS = 8 * MS_PER_SECOND
export const DEMO_REQUEST_DELAY_MS = 12 * MS_PER_SECOND
export const DEMO_LOAN_DAYS = 2

export const WEBHOOK_TIMEOUT_MS = 10_000
export const SIGNATURE_TOLERANCE_SECONDS = 300

export const NOTIFICATION_RETRY_DELAYS_MS = [
  15_000,
  MS_PER_MINUTE,
  5 * MS_PER_MINUTE,
  30 * MS_PER_MINUTE,
  120 * MS_PER_MINUTE,
] as const

export const HTTP_STATUS = {
  ok: 200,
  badRequest: 400,
  unauthorized: 401,
  notFound: 404,
} as const
