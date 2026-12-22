import type { ComponentProps } from "react"

import { Badge } from "@/components/ui/badge"

import { LandingSection } from "./landing-section"

type Step = {
  status: string
  variant: ComponentProps<typeof Badge>["variant"]
  title: string
  text: string
}

const STEPS: Step[] = [
  {
    status: "Available",
    variant: "secondary",
    title: "A lender lists a tool",
    text: "A name, a category, its condition and a short description. That is the whole form.",
  },
  {
    status: "Pending",
    variant: "secondary",
    title: "A borrower asks for dates",
    text: "Pick a first and a last day. Days that are already booked cannot be requested.",
  },
  {
    status: "Approved",
    variant: "default",
    title: "The lender answers",
    text: "Approve or decline. Once approved, those days are held for the borrower.",
  },
  {
    status: "Returned",
    variant: "secondary",
    title: "The tool comes back",
    text: "The lender marks it as returned, and the tool is ready for the next neighbor.",
  },
]

export function HowItWorks() {
  return (
    <LandingSection
      id="how-it-works"
      title="One loan, four steps"
      description="Every loan shows where it stands, with the same words for the lender and the borrower."
    >
      <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
        {STEPS.map(({ status, variant, title, text }) => (
          <li
            key={status}
            className="flex flex-col items-start gap-3 border-t lg:pr-8"
          >
            <Badge variant={variant} className="-mt-2.5">
              {status}
            </Badge>
            <h3 className="mt-2 font-medium">{title}</h3>
            <p className="text-pretty text-muted-foreground">{text}</p>
          </li>
        ))}
      </ol>
    </LandingSection>
  )
}
