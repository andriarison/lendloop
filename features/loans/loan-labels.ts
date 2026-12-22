import type { FunctionReturnType } from "convex/server"
import { formatDistanceToNow } from "date-fns"

import type { api } from "@/convex/_generated/api"

export type Loan = FunctionReturnType<typeof api.loans.listMine>[number]
export type LoanActivityEntry = Loan["activity"][number]

type NotificationEntry = Extract<LoanActivityEntry, { type: "notification" }>

const NOTICE_LABELS: Record<NotificationEntry["kind"], string> = {
  loan_requested: "Request notice",
  loan_approved: "Approval notice",
  loan_declined: "Decline notice",
  loan_returned: "Return notice",
}

export function describeActivity(entry: LoanActivityEntry): string {
  const when = formatDistanceToNow(entry.at, { addSuffix: true })

  if (entry.type === "reminder") {
    return entry.status === "sent"
      ? `Reminder sent ${when}`
      : `Reminder not sent ${when}`
  }

  const notice = NOTICE_LABELS[entry.kind]
  if (entry.state === "delivered") return `${notice} sent ${when}`
  if (entry.state === "failed") return `${notice} not sent`
  return entry.attempts > 1
    ? `${notice} waiting, attempt ${entry.attempts}`
    : `${notice} waiting to be sent`
}

export function isActivityProblem(entry: LoanActivityEntry): boolean {
  return entry.type === "reminder"
    ? entry.status === "failed"
    : entry.state === "failed"
}

export function isActivityWaiting(entry: LoanActivityEntry): boolean {
  return entry.type === "notification" && entry.state === "pending"
}
