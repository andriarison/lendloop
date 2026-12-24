import type { ReactNode } from "react"

import { LoanCard } from "./loan-card"
import type { Loan } from "./loan-labels"
import type { LoanSide } from "./loan-messages"

type LoanListProps = {
  loans: Loan[]
  side?: LoanSide
  describeParties: (loan: Loan) => string
  renderActions?: (loan: Loan) => ReactNode
}

export function LoanList({
  loans,
  side,
  describeParties,
  renderActions,
}: LoanListProps) {
  return (
    <ul className="grid gap-4 md:grid-cols-2">
      {loans.map((loan) => (
        <li key={loan.id}>
          <LoanCard
            loan={loan}
            side={side}
            parties={describeParties(loan)}
            actions={renderActions?.(loan)}
          />
        </li>
      ))}
    </ul>
  )
}
