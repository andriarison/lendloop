import { useState } from "react"

import type { Loan } from "@/features/loans/loan-labels"

import { createDemoLoan } from "./demo-data"
import { type DemoStep, STEP_BY_STATUS, STEPS } from "./loan-steps"

export function useDemoLoan() {
  const [loan, setLoan] = useState<Loan | null>(null)
  const [hasActed, setHasActed] = useState(false)

  function moveTo(status: Loan["status"] | null) {
    setLoan(status && createDemoLoan(status))
  }

  return {
    loan,
    hasActed,
    step: loan ? STEP_BY_STATUS[loan.status] : "find",
    selectStep(step: DemoStep) {
      setHasActed(false)
      moveTo(STEPS[step].status)
    },
    act(status: Loan["status"] | null) {
      setHasActed(true)
      moveTo(status)
    },
  }
}
