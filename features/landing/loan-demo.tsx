"use client"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { trackScroll } from "@/lib/scroll-progress"

import { DemoPanes } from "./demo-panes"
import { DECLINED_STEP, type DemoStep, STEPS } from "./loan-steps"
import { LoanShelf } from "./loan-shelf"
import { Pegboard } from "./pegboard"
import styles from "./scroll.module.css"
import { Tilt } from "./tilt"
import { useDemoLoan } from "./use-demo-loan"

export function LoanDemo() {
  const { loan, step, hasActed, selectStep, act } = useDemoLoan()
  const { title, text } =
    loan?.status === "declined" ? DECLINED_STEP : STEPS[step]

  return (
    <section
      ref={trackScroll}
      aria-labelledby="how-it-works"
      className="flex flex-col gap-6"
    >
      <h2
        id="how-it-works"
        className="scroll-mt-8 text-center text-lg font-medium"
      >
        Try a loan from both sides
      </h2>
      <Tabs
        value={step}
        onValueChange={(value: DemoStep) => selectStep(value)}
        className="items-stretch gap-6"
      >
        <TabsList className="self-center group-data-horizontal/tabs:h-11">
          {Object.entries(STEPS).map(([value, { label }]) => (
            <TabsTrigger key={value} value={value} className="px-3.5 sm:px-6">
              {label}
            </TabsTrigger>
          ))}
        </TabsList>
        <p
          aria-live="polite"
          className="min-h-14 text-center text-lg text-balance text-muted-foreground"
        >
          <span className="font-medium text-foreground">{title}</span> {text}
        </p>
        <TabsContent
          key="demo"
          value={step}
          tabIndex={-1}
          className="text-base"
        >
          <Tilt className={styles.standUp}>
            <Pegboard className="flex flex-col gap-4 p-3 shadow-2xl sm:gap-6 sm:p-8 lg:px-12">
              <LoanShelf isLent={loan?.status === "approved"} />
              <DemoPanes loan={loan} shouldFocusNext={hasActed} onAct={act} />
            </Pegboard>
          </Tilt>
        </TabsContent>
      </Tabs>
      <p className="text-center text-sm text-muted-foreground">
        A demo with fictional neighbors. Nothing is saved.
      </p>
    </section>
  )
}
