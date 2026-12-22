"use client"

import { OVERDUE_LOAN } from "./demo-data"
import { DemoLoanCard } from "./demo-loan-card"
import { FeatureRow } from "./feature-row"
import { Pegboard } from "./pegboard"

const POINTS = [
  {
    title: "A daily check",
    text: "Once a day, an automation looks for loans past their last day and prepares a reminder for the borrower.",
  },
  {
    title: "One reminder a day, at most",
    text: "Each loan records its reminder for the day, so a second check does not repeat it.",
  },
  {
    title: "Visible to both sides",
    text: "The loan shows when a reminder or a notice went out, and when one is still waiting.",
  },
]

export function Reminders() {
  return (
    <FeatureRow
      id="reminders"
      title="Late tools get a daily reminder"
      points={POINTS}
      visual={
        <Pegboard caption="A late loan and its last reminder. Example data.">
          <DemoLoanCard loan={OVERDUE_LOAN} parties="Lent by Theo to Maya" />
        </Pegboard>
      }
    />
  )
}
