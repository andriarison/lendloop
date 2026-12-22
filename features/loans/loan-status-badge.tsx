import type { ComponentProps } from "react"

import { Badge } from "@/components/ui/badge"
import { getToday } from "@/lib/dates"

import type { Loan } from "./loan-labels"

type BadgeStyle = {
  label: string
  variant: ComponentProps<typeof Badge>["variant"]
}

const STATUS_STYLES: Record<Loan["status"], BadgeStyle> = {
  pending: { label: "Pending", variant: "secondary" },
  approved: { label: "Approved", variant: "default" },
  declined: { label: "Declined", variant: "outline" },
  returned: { label: "Returned", variant: "outline" },
}

const OVERDUE_STYLE: BadgeStyle = { label: "Overdue", variant: "destructive" }

export function LoanStatusBadge({ loan }: { loan: Loan }) {
  const isOverdue = loan.status === "approved" && loan.endDate < getToday()
  const { label, variant } = isOverdue
    ? OVERDUE_STYLE
    : STATUS_STYLES[loan.status]

  return <Badge variant={variant}>{label}</Badge>
}
