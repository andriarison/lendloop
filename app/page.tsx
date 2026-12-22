import { AvailableTools } from "@/features/landing/available-tools"
import { Closing } from "@/features/landing/closing"
import { Faq } from "@/features/landing/faq"
import { Hero } from "@/features/landing/hero"
import { HowItWorks } from "@/features/landing/how-it-works"
import { LandingFooter } from "@/features/landing/landing-footer"
import { LenderControl } from "@/features/landing/lender-control"
import { Privacy } from "@/features/landing/privacy"
import { Reminders } from "@/features/landing/reminders"

export default function HomePage() {
  return (
    <>
      <main className="mx-auto flex max-w-5xl flex-col gap-20 px-4 py-12 sm:gap-28 sm:py-20">
        <Hero />
        <AvailableTools />
        <HowItWorks />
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
