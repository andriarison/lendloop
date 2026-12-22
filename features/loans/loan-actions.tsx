"use client"

import { useMutation } from "convex/react"

import { PendingButton } from "@/components/pending-button"
import { FieldError } from "@/components/ui/field"
import { api } from "@/convex/_generated/api"
import { useAsyncAction } from "@/hooks/use-async-action"

import type { Loan } from "./loan-labels"

export function LoanActions({ loan }: { loan: Loan }) {
  const approve = useMutation(api.loans.approve)
  const decline = useMutation(api.loans.decline)
  const markReturned = useMutation(api.loans.markReturned)
  const { run, isPending, error } = useAsyncAction()
  const target = { loanId: loan.id }

  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap gap-2">
        {loan.status === "pending" ? (
          <>
            <PendingButton
              isPending={isPending}
              onClick={() => run(() => approve(target), "Request approved")}
            >
              Approve
            </PendingButton>
            <PendingButton
              variant="outline"
              isPending={isPending}
              onClick={() => run(() => decline(target), "Request declined")}
            >
              Decline
            </PendingButton>
          </>
        ) : (
          <PendingButton
            variant="outline"
            isPending={isPending}
            onClick={() =>
              run(() => markReturned(target), "Loan marked as returned")
            }
          >
            Mark as returned
          </PendingButton>
        )}
      </div>
      {error && <FieldError>{error}</FieldError>}
    </div>
  )
}
