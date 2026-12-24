import { CalendarBlankIcon } from "@phosphor-icons/react"
import type { ReactNode } from "react"

import { ToolStage } from "@/features/tools/tool-stage"
import { formatDateRange } from "@/lib/dates"

import { LoanActivity } from "./loan-activity"
import type { Loan } from "./loan-labels"
import { LoanStatusBadge } from "./loan-status-badge"

type LoanCardProps = { loan: Loan; parties: string; actions?: ReactNode }

export function LoanCard({ loan, parties, actions }: LoanCardProps) {
  return (
    <article
      data-spin-area
      className="flex h-full flex-col rounded-3xl border bg-card p-2 text-sm text-card-foreground"
    >
      <div className="flex gap-3">
        <ToolStage
          name={loan.toolName}
          category={loan.toolCategory}
          className="self-start p-2"
          modelClassName="size-20"
        />
        <div className="flex min-w-0 flex-1 flex-col items-start gap-1 py-1 pe-1">
          <LoanStatusBadge loan={loan} />
          <h2 className="mt-1 text-base font-medium wrap-anywhere">
            {loan.toolName}
          </h2>
          <p className="wrap-anywhere text-muted-foreground">{parties}</p>
          <p className="flex items-center gap-1.5">
            <CalendarBlankIcon
              aria-hidden
              className="size-4 shrink-0 text-muted-foreground"
            />
            {formatDateRange(loan.startDate, loan.endDate)}
          </p>
        </div>
      </div>
      {(loan.activity.length > 0 || actions) && (
        <div className="flex flex-1 flex-col justify-between gap-4 p-3">
          <LoanActivity entries={loan.activity} />
          {actions}
        </div>
      )}
    </article>
  )
}
