import type { ReactNode } from "react"

import { LoanCard } from "./loan-card"
import type { Loan } from "./loan-labels"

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
      {loans.map((loan) => (
        <li key={loan.id}>
          <LoanCard
            loan={loan}
            parties={describeParties(loan)}
            actions={renderActions?.(loan)}
          />
        </li>
      ))}
    </ul>
  )
}
