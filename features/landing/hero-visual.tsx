"use client"

import { Button } from "@/components/ui/button"
import { ToolCard } from "@/features/tools/tool-card"

import { DEMO_TOOL, RETURNED_LOAN } from "./demo-data"
import { DemoLoanCard } from "./demo-loan-card"
import { Pegboard } from "./pegboard"

export function HeroVisual() {
  return (
    <Pegboard caption="A listing and a finished loan. Maya and Theo are fictional.">
      <div className="sm:mr-10">
        <ToolCard
          tool={DEMO_TOOL}
          actions={<Button tabIndex={-1}>Request to borrow</Button>}
        />
      </div>
      <div className="sm:ml-10">
        <DemoLoanCard loan={RETURNED_LOAN} parties="Lent by Maya to Theo" />
      </div>
    </Pegboard>
  )
}
