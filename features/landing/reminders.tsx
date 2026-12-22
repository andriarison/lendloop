"use client"

import { LoanActivity } from "@/features/loans/loan-activity"

import { BentoCard } from "./bento-card"
import { DELIVERY_EXAMPLES, OVERDUE_LOAN } from "./demo-data"
import { DemoLoanCard } from "./demo-loan-card"
import { LandingSection } from "./landing-section"
import { ReminderDays } from "./reminder-days"
import { TwoToneTitle } from "./two-tone-title"

export function Reminders() {
  return (
    <LandingSection labelledBy="reminders">
      <TwoToneTitle
        id="reminders"
        lead="Late tools get a reminder."
        rest="You do not have to ask."
      />
      <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <BentoCard
          isLayered
          title="Checked every day."
          text="An automation looks for loans past their last day and prepares a reminder for the borrower."
        >
          <DemoLoanCard loan={OVERDUE_LOAN} parties="Lent by Maya" />
        </BentoCard>
        <BentoCard
          isLayered
          title="Once a day, at most."
          text="Reminders stop when the lender marks the tool as returned."
        >
          <ReminderDays />
        </BentoCard>
        <BentoCard
          isLayered
          title="Nothing hidden."
          text="Both sides see which notices were sent, which are waiting and which were not sent."
          className="md:col-span-2 lg:col-span-1"
        >
          <div className="rounded-4xl bg-background p-5 text-sm">
            <LoanActivity entries={DELIVERY_EXAMPLES} />
          </div>
        </BentoCard>
      </ul>
    </LandingSection>
  )
}
