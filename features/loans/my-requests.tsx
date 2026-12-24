"use client"

import { HandArrowDownIcon } from "@phosphor-icons/react"
import { useQuery } from "convex/react"
import Link from "next/link"

import { CardGridSkeleton } from "@/components/card-grid-skeleton"
import { EmptyState } from "@/components/empty-state"
import { PageHeader } from "@/components/page-header"
import { Button } from "@/components/ui/button"
import { api } from "@/convex/_generated/api"

import { LoanList } from "./loan-list"

export function MyRequests() {
  const loans = useQuery(api.loans.listMine)

  return (
    <>
      <PageHeader
        title="My requests"
        description="The tools you asked to borrow."
      />
      {!loans && <CardGridSkeleton />}
      {loans?.length === 0 && (
        <EmptyState
          icon={HandArrowDownIcon}
          title="No requests yet"
          description="Find a tool and ask its lender for the dates you need."
          action={
            <Button nativeButton={false} render={<Link href="/tools" />}>
              Browse tools
            </Button>
          }
        />
      )}
      {loans && loans.length > 0 && (
        <LoanList
          loans={loans}
          side="borrower"
          describeParties={({ lenderName }) => `Lent by ${lenderName}`}
        />
      )}
    </>
  )
}
