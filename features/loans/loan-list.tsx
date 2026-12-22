import type { ReactNode } from "react"

import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { formatDateRange } from "@/lib/dates"

import { LoanActivity } from "./loan-activity"
import type { Loan } from "./loan-labels"
import { LoanStatusBadge } from "./loan-status-badge"

type LoanListProps = {
  loans: Loan[]
  describeParties: (loan: Loan) => string
  renderActions?: (loan: Loan) => ReactNode
}

export function LoanList({
  loans,
  describeParties,
  renderActions,
}: LoanListProps) {
  return (
    <ul className="grid gap-4 md:grid-cols-2">
      {loans.map((loan) => {
        const actions = renderActions?.(loan)
        return (
          <li key={loan.id}>
            <Card size="sm" className="h-full">
              <CardHeader>
                <CardTitle>
                  <h2 className="wrap-anywhere">{loan.toolName}</h2>
                </CardTitle>
                <CardDescription>{describeParties(loan)}</CardDescription>
                <CardAction>
                  <LoanStatusBadge loan={loan} />
                </CardAction>
              </CardHeader>
              <CardContent className="flex flex-1 flex-col gap-3">
                <p>{formatDateRange(loan.startDate, loan.endDate)}</p>
                <LoanActivity entries={loan.activity} />
              </CardContent>
              {actions && <CardFooter>{actions}</CardFooter>}
            </Card>
          </li>
        )
      })}
    </ul>
  )
}
