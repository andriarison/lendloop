"use client"

import { Button } from "@/components/ui/button"
import { ToolCard } from "@/features/tools/tool-card"

import { BentoCard } from "./bento-card"
import { BookedWeek } from "./booked-week"
import { DEMO_TOOL, PENDING_LOAN } from "./demo-data"
import { DemoLoanCard } from "./demo-loan-card"
import { LandingSection } from "./landing-section"
import { TwoToneTitle } from "./two-tone-title"

export function LenderControl() {
  return (
    <LandingSection labelledBy="lender-control">
      <TwoToneTitle
        id="lender-control"
        lead="Your tools."
        rest="You decide who borrows."
      />
      <ul className="grid gap-4 lg:grid-cols-5">
        <BentoCard
          title="No double bookings."
          text="Two approved loans can never share a day. A late tool stays booked until you have it back."
          className="lg:col-span-3"
        >
          <BookedWeek />
        </BentoCard>
        <BentoCard
          isLayered
          title="You answer every request."
          text="Only you can approve it or decline it."
          className="lg:col-span-2"
        >
          <DemoLoanCard
            loan={PENDING_LOAN}
            parties="Asked by Theo"
            actions={
              <div className="flex gap-2">
                <Button>Approve</Button>
                <Button variant="outline">Decline</Button>
              </div>
            }
          />
        </BentoCard>
        <BentoCard
          isLayered
          title="Edit or remove a listing when you like."
          text="Pending requests are declined when a tool is removed. Current loans stay open until the return."
          className="lg:col-span-5 lg:grid lg:grid-cols-2 lg:items-center"
        >
          <ToolCard
            tool={{ ...DEMO_TOOL, isMine: true }}
            actions={
              <>
                <Button variant="outline">Edit</Button>
                <Button variant="destructive">Remove</Button>
              </>
            }
          />
        </BentoCard>
      </ul>
    </LandingSection>
  )
}
