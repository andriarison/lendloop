"use client"

import { Button } from "@/components/ui/button"

import { PENDING_LOAN } from "./demo-data"
import { DemoLoanCard } from "./demo-loan-card"
import { FeatureRow } from "./feature-row"
import { Pegboard } from "./pegboard"

const POINTS = [
  {
    title: "You answer every request",
    text: "Nothing is lent until you approve it. Only you can approve, decline or mark the tool as returned.",
  },
  {
    title: "No double bookings",
    text: "Two approved loans can never share a day. A late tool stays booked until you have it back.",
  },
  {
    title: "Your listing stays yours",
    text: "Edit or remove a listing when you like. Pending requests are declined, and current loans stay open until the return.",
  },
]

export function LenderControl() {
  return (
    <FeatureRow
      id="lender-control"
      title="You decide who borrows"
      points={POINTS}
      visual={
        <Pegboard caption="What a lender sees when a neighbor asks. Example data.">
          <DemoLoanCard
            loan={PENDING_LOAN}
            parties="Asked by Theo"
            actions={
              <div className="flex gap-2">
                <Button tabIndex={-1}>Approve</Button>
                <Button tabIndex={-1} variant="outline">
                  Decline
                </Button>
              </div>
            }
          />
        </Pegboard>
      }
    />
  )
}
