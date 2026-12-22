"use client"

import { TrayIcon } from "@phosphor-icons/react"

import { EmptyState } from "@/components/empty-state"
import { Button } from "@/components/ui/button"
import type { Loan } from "@/features/loans/loan-labels"
import { ToolCard } from "@/features/tools/tool-card"

import { DEMO_TOOL } from "./demo-data"
import { DemoLoanCard } from "./demo-loan-card"
import { DemoPane } from "./demo-pane"

type DemoPanesProps = {
  loan: Loan | null
  // Each action replaces its own button, so focus follows to the next one.
  shouldFocusNext: boolean
  onAct: (status: Loan["status"] | null) => void
}

export function DemoPanes({ loan, shouldFocusNext, onAct }: DemoPanesProps) {
  const isClosed = loan?.status === "returned" || loan?.status === "declined"

  return (
    <div key={loan?.status} className="grid gap-4 md:grid-cols-2">
      <DemoPane name="Theo" role="borrower">
        {loan ? (
          <DemoLoanCard
            loan={loan}
            parties={`Lent by ${loan.lenderName}`}
            actions={
              isClosed && (
                <Button
                  autoFocus={shouldFocusNext}
                  variant="outline"
                  onClick={() => onAct(null)}
                >
                  Start again
                </Button>
              )
            }
          />
        ) : (
          <div>
            <ToolCard
              tool={DEMO_TOOL}
              actions={
                <Button
                  autoFocus={shouldFocusNext}
                  onClick={() => onAct("pending")}
                >
                  Request to borrow
                </Button>
              }
            />
          </div>
        )}
      </DemoPane>
      <DemoPane name="Maya" role="lender">
        {loan ? (
          <DemoLoanCard
            loan={loan}
            parties={`Asked by ${loan.borrowerName}`}
            actions={
              !isClosed && (
                <LenderActions
                  status={loan.status}
                  shouldFocusNext={shouldFocusNext}
                  onAct={onAct}
                />
              )
            }
          />
        ) : (
          <EmptyState
            icon={TrayIcon}
            title="No requests to answer"
            description="You get a notification when a neighbor asks for a tool."
          />
        )}
      </DemoPane>
    </div>
  )
}

type LenderActionsProps = Omit<DemoPanesProps, "loan"> & {
  status: Loan["status"]
}

function LenderActions({ status, shouldFocusNext, onAct }: LenderActionsProps) {
  if (status === "approved") {
    return (
      <Button
        autoFocus={shouldFocusNext}
        variant="outline"
        onClick={() => onAct("returned")}
      >
        Mark as returned
      </Button>
    )
  }

  return (
    <div className="flex flex-wrap gap-2">
      <Button autoFocus={shouldFocusNext} onClick={() => onAct("approved")}>
        Approve
      </Button>
      <Button variant="outline" onClick={() => onAct("declined")}>
        Decline
      </Button>
    </div>
  )
}
