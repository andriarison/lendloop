"use client"

import { LoanActivity } from "@/features/loans/loan-activity"

import { BentoCard } from "./bento-card"
import { REMINDER_TURN } from "./constants"
import { DELIVERY_EXAMPLES, OVERDUE_LOAN } from "./demo-data"
import { DemoLoanCard } from "./demo-loan-card"
import { LandingSection } from "./landing-section"
import { ModelScene } from "./model-scene"
import { ReminderDays } from "./reminder-days"
import styles from "./scroll.module.css"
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
          title="Checked every day."
          text="An automation looks for loans past their last day and prepares a reminder for the borrower."
        >
          <ModelScene tool="clock" turn={REMINDER_TURN.clock} followsScroll>
            <DemoLoanCard loan={OVERDUE_LOAN} parties="Lent by Maya" />
          </ModelScene>
        </BentoCard>
        <BentoCard
          title="Once a day, at most."
          text="Reminders stop when the lender marks the tool as returned."
        >
          <ModelScene
            tool="bell"
            accent="amber"
            turn={REMINDER_TURN.bell}
            followsScroll
          >
            <ReminderDays />
          </ModelScene>
        </BentoCard>
        <BentoCard
          title="Nothing hidden."
          text="Both sides see which notices were sent, which are waiting and which were not sent."
          className="md:col-span-2 lg:col-span-1"
        >
          <ModelScene
            tool="envelope"
            turn={REMINDER_TURN.envelope}
            followsScroll
          >
            <div
              className={`${styles.sequence} rounded-4xl bg-background p-5 text-sm`}
            >
              <LoanActivity entries={DELIVERY_EXAMPLES} />
            </div>
          </ModelScene>
        </BentoCard>
      </ul>
    </LandingSection>
  )
}
