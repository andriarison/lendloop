"use client"

import { TrayIcon } from "@phosphor-icons/react"
import { useQuery } from "convex/react"

import { CardGridSkeleton } from "@/components/card-grid-skeleton"
import { EmptyState } from "@/components/empty-state"
import { PageHeader } from "@/components/page-header"
import { api } from "@/convex/_generated/api"

import { LoanActions } from "./loan-actions"
import { LoanList } from "./loan-list"

export function IncomingRequests() {
  const loans = useQuery(api.loans.listIncoming)

  return (
    <>
      <PageHeader
        title="Incoming requests"
        description="Neighbors who want to borrow your tools."
      />
      {!loans && <CardGridSkeleton />}
      {loans?.length === 0 && (
        <EmptyState
          icon={TrayIcon}
          title="No requests to answer"
          description="You get a notification when a neighbor asks for a tool."
        />
      )}
      {loans && loans.length > 0 && (
        <LoanList
          loans={loans}
          side="lender"
          describeParties={({ borrowerName }) => `Asked by ${borrowerName}`}
          renderActions={(loan) =>
            loan.status === "pending" || loan.status === "approved" ? (
              <LoanActions loan={loan} />
            ) : null
          }
        />
      )}
    </>
  )
}
