import {
  ArrowUUpLeftIcon,
  CheckIcon,
  ClockIcon,
  type Icon,
  WarningIcon,
  XIcon,
} from "@phosphor-icons/react"
import type { ComponentProps } from "react"

import { Badge } from "@/components/ui/badge"
import { getToday } from "@/lib/dates"

import type { Loan } from "./loan-labels"

type BadgeStyle = {
  label: string
  icon: Icon
  variant: ComponentProps<typeof Badge>["variant"]
}

const STATUS_STYLES: Record<Loan["status"], BadgeStyle> = {
  pending: { label: "Pending", icon: ClockIcon, variant: "secondary" },
  approved: { label: "Approved", icon: CheckIcon, variant: "default" },
  declined: { label: "Declined", icon: XIcon, variant: "outline" },
  returned: { label: "Returned", icon: ArrowUUpLeftIcon, variant: "outline" },
}

const OVERDUE_STYLE: BadgeStyle = {
  label: "Overdue",
  icon: WarningIcon,
  variant: "destructive",
}

export function LoanStatusBadge({ loan }: { loan: Loan }) {
  const isOverdue = loan.status === "approved" && loan.endDate < getToday()
  const {
    label,
    icon: StatusIcon,
    variant,
  } = isOverdue ? OVERDUE_STYLE : STATUS_STYLES[loan.status]

  return (
    <Badge variant={variant}>
      <StatusIcon aria-hidden data-icon="inline-start" />
      {label}
    </Badge>
  )
}
