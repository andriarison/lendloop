"use client"

import { useQuery } from "convex/react"

import { CardGridSkeleton } from "@/components/card-grid-skeleton"
import { api } from "@/convex/_generated/api"
import { LoanList } from "@/features/loans/loan-list"

export function AllLoans() {
  const loans = useQuery(api.loans.listAll)

  return (
    <section aria-labelledby="all-loans" className="flex flex-col gap-4">
      <h2 id="all-loans" className="text-lg font-semibold">
        All loans
      </h2>
      {!loans && <CardGridSkeleton />}
      {loans?.length === 0 && (
        <p className="text-muted-foreground">
          Loans appear here after the first request.
        </p>
      )}
      {loans && loans.length > 0 && (
        <LoanList
          loans={loans}
          describeParties={({ lenderName, borrowerName }) =>
            `From ${lenderName} to ${borrowerName}`
          }
        />
      )}
    </section>
  )
}
