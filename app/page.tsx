import type { Metadata } from "next"

import { AvailableTools } from "@/features/landing/available-tools"
import { Closing } from "@/features/landing/closing"
import { Faq } from "@/features/landing/faq"
import { Hero } from "@/features/landing/hero"
import { LandingFooter } from "@/features/landing/landing-footer"
import { LenderControl } from "@/features/landing/lender-control"
import { Privacy } from "@/features/landing/privacy"
import { Reminders } from "@/features/landing/reminders"
import { Statement } from "@/features/landing/statement"
import { StructuredData } from "@/features/landing/structured-data"

export const metadata: Metadata = { alternates: { canonical: "/" } }

export default function HomePage() {
  return (
    <>
      <StructuredData />
      <main className="mx-auto max-w-6xl max-xl:overflow-x-clip xl:border-x">
        <Hero />
        <AvailableTools />
        <Statement />
        <LenderControl />
        <Reminders />
        <Privacy />
        <Faq />
        <Closing />
      </main>
      <LandingFooter />
    </>
  )
}
