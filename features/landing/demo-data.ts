import { MS_PER_DAY } from "@/convex/constants"
import type { Loan, LoanActivityEntry } from "@/features/loans/loan-labels"
import type { Tool } from "@/features/tools/tool-options"
import { getToday } from "@/lib/dates"

import {
  DEMO_LOAN_DAYS,
  DEMO_RETRY_ATTEMPT,
  MS_PER_HOUR,
  REMINDER_AGE_HOURS,
} from "./constants"

type Notice = Extract<LoanActivityEntry, { type: "notification" }>

export const DEMO_TOOL: Tool = {
  id: "demo-drill" as Tool["id"],
  name: "Cordless drill",
  category: "power_tools",
  condition: "like_new",
  description: "18 V, two batteries and a set of wood bits.",
  ownerName: "Maya",
  isTrustedLender: true,
  isMine: false,
  isAvailable: true,
  bookedRanges: [],
  myLoanStatus: null,
}

const DEMO_DATES = { startDate: "2026-06-12", endDate: "2026-06-14" }

export const BOOKED_TOOL: Tool = { ...DEMO_TOOL, bookedRanges: [DEMO_DATES] }

const DEMO_LOAN: Loan = {
  ...DEMO_DATES,
  id: "demo-loan" as Loan["id"],
  status: "pending",
  toolName: DEMO_TOOL.name,
  toolCategory: DEMO_TOOL.category,
  lenderName: DEMO_TOOL.ownerName,
  borrowerName: "Theo",
  activity: [],
}

export const PENDING_LOAN: Loan = DEMO_LOAN

export const RETURNED_LOAN: Loan = { ...DEMO_LOAN, status: "returned" }

const SENT_REMINDER: LoanActivityEntry = {
  type: "reminder",
  id: "demo-reminder" as never,
  status: "sent",
  at: Date.now() - REMINDER_AGE_HOURS * MS_PER_HOUR,
}

export const OVERDUE_LOAN: Loan = {
  ...DEMO_LOAN,
  status: "approved",
  activity: [SENT_REMINDER],
}

function createNotice(
  kind: Notice["kind"],
  progress: Partial<Notice> = {}
): Notice {
  return {
    type: "notification",
    id: `demo-${kind}` as Notice["id"],
    kind,
    state: "delivered",
    attempts: 1,
    at: Date.now(),
    ...progress,
  }
}

export const DELIVERY_EXAMPLES: LoanActivityEntry[] = [
  createNotice("loan_approved", {
    state: "pending",
    attempts: DEMO_RETRY_ATTEMPT,
  }),
  SENT_REMINDER,
  createNotice("loan_returned", { state: "failed" }),
]

const NOTICES_BY_STATUS: Record<Loan["status"], Notice["kind"][]> = {
  pending: ["loan_requested"],
  approved: ["loan_requested", "loan_approved"],
  declined: ["loan_requested", "loan_declined"],
  returned: ["loan_requested", "loan_approved", "loan_returned"],
}

// Starts today, so that an approved demo loan never reads as overdue.
export function createDemoLoan(status: Loan["status"]): Loan {
  const lastDay = new Date(Date.now() + DEMO_LOAN_DAYS * MS_PER_DAY)

  return {
    ...DEMO_LOAN,
    status,
    startDate: getToday(),
    endDate: lastDay.toISOString().split("T")[0],
    activity: NOTICES_BY_STATUS[status].map((kind) => createNotice(kind)),
  }
}
