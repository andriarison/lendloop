"use client"

import type { ReactNode } from "react"

import type { Loan } from "@/features/loans/loan-labels"
import { LoanList } from "@/features/loans/loan-list"

type DemoLoanCardProps = { loan: Loan; parties: string; actions?: ReactNode }

export function DemoLoanCard({ loan, parties, actions }: DemoLoanCardProps) {
  return (
    <div className="[&>ul]:grid-cols-1">
      <LoanList
        loans={[loan]}
        describeParties={() => parties}
        renderActions={() => actions}
      />
    </div>
  )
}
