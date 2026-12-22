import { MS_PER_DAY } from "@/convex/constants"
import type { Loan } from "@/features/loans/loan-labels"
import type { Tool } from "@/features/tools/tool-options"

const REMINDER_AGE_DAYS = 2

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
}

// Single-day loans: Node and browsers space date ranges differently, which
// breaks hydration on this prerendered page.
const DEMO_DAY = "2026-06-12"

const DEMO_LOAN: Loan = {
  id: "demo-loan" as Loan["id"],
  status: "pending",
  toolName: DEMO_TOOL.name,
  lenderName: DEMO_TOOL.ownerName,
  borrowerName: "Theo",
  startDate: DEMO_DAY,
  endDate: DEMO_DAY,
  activity: [],
}

export const PENDING_LOAN: Loan = DEMO_LOAN

export const RETURNED_LOAN: Loan = { ...DEMO_LOAN, status: "returned" }

export const OVERDUE_LOAN: Loan = {
  ...DEMO_LOAN,
  toolName: "Two-person tent",
  lenderName: "Theo",
  borrowerName: "Maya",
  status: "approved",
  activity: [
    {
      type: "reminder",
      id: "demo-reminder" as never,
      status: "sent",
      at: Date.now() - REMINDER_AGE_DAYS * MS_PER_DAY,
    },
  ],
}
