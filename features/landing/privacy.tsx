"use client"

import type { ReactNode } from "react"

import {
  Item,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ToolCard } from "@/features/tools/tool-card"
import { CATEGORY_ICONS, CATEGORY_LABELS } from "@/features/tools/tool-options"

import { VISIBLE_DETAILS } from "./constants"
import { BOOKED_TOOL, DEMO_TOOL, RETURNED_LOAN } from "./demo-data"
import { DemoLoanCard } from "./demo-loan-card"
import { LandingSection } from "./landing-section"
import styles from "./landing.module.css"
import { Pegboard } from "./pegboard"
import { Tilt } from "./tilt"
import { TwoToneTitle } from "./two-tone-title"
import { ViewerDetails } from "./viewer-details"

type Viewer = keyof typeof VISIBLE_DETAILS

const CategoryIcon = CATEGORY_ICONS[DEMO_TOOL.category]

const VIEWERS: Record<Viewer, { label: string; preview: ReactNode }> = {
  visitor: {
    label: "Visitor",
    preview: (
      <Item variant="outline" className="rounded-4xl bg-card">
        <ItemMedia variant="icon">
          <CategoryIcon />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>{DEMO_TOOL.name}</ItemTitle>
          <ItemDescription>
            {CATEGORY_LABELS[DEMO_TOOL.category]}
          </ItemDescription>
        </ItemContent>
      </Item>
    ),
  },
  neighbor: {
    label: "Neighbor",
    preview: <ToolCard tool={BOOKED_TOOL} />,
  },
  party: {
    label: "Loan party",
    preview: (
      <div className="flex flex-col gap-4">
        <ToolCard tool={BOOKED_TOOL} />
        <DemoLoanCard loan={RETURNED_LOAN} parties="Lent by Maya to Theo" />
      </div>
    ),
  },
}

export function Privacy() {
  return (
    <LandingSection labelledBy="privacy">
      <TwoToneTitle
        id="privacy"
        lead="Your name stays"
        rest="among neighbors."
      />
      <Tabs defaultValue="visitor" className="gap-8">
        <TabsList className="self-center group-data-horizontal/tabs:h-11">
          {Object.entries(VIEWERS).map(([viewer, { label }]) => (
            <TabsTrigger key={viewer} value={viewer} className="px-3.5 sm:px-6">
              {label}
            </TabsTrigger>
          ))}
        </TabsList>
        {Object.entries(VIEWERS).map(([viewer, { preview }]) => (
          <TabsContent
            key={viewer}
            value={viewer}
            className="grid items-center gap-8 rounded-4xl text-base focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-8 focus-visible:ring-offset-background lg:grid-cols-2 lg:gap-16"
          >
            <Pegboard
              inert
              aria-hidden
              className="flex flex-col justify-center p-5 sm:p-10 lg:min-h-112"
            >
              <Tilt isAngled>
                <div className={styles.stack}>
                  <div className={styles.flipIn}>{preview}</div>
                </div>
              </Tilt>
            </Pegboard>
            <ViewerDetails visibleCount={VISIBLE_DETAILS[viewer as Viewer]} />
          </TabsContent>
        ))}
      </Tabs>
      <p className="mx-auto max-w-2xl text-center text-sm text-pretty text-muted-foreground">
        Neighbors are signed in. Loan parties are the lender and the borrower of
        one loan. Admins can also view every loan, with both names. Email
        addresses are used for notices and never shown in the app.
      </p>
    </LandingSection>
  )
}
