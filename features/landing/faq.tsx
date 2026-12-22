"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

import { LandingSection } from "./landing-section"
import { TwoToneTitle } from "./two-tone-title"

const QUESTIONS = [
  {
    question: "Does it cost anything?",
    answer:
      "LendLoop has no payments. Neighbors lend and borrow without money changing hands in the app.",
  },
  {
    question: "How do we arrange the handover?",
    answer:
      "The app keeps the dates and the answer. You and your neighbor agree on the time and place yourselves, outside the app.",
  },
  {
    question: "What is a Trusted Lender?",
    answer:
      "A mark that an admin gives to a lender. It appears on each of that lender’s tools.",
  },
  {
    question: "Are the notices real emails?",
    answer:
      "Not in this demo. Each notice goes through a signed automation that logs the message instead of sending it.",
  },
  {
    question: "What if a notice cannot go out?",
    answer:
      "The loan is saved anyway. The notice shows as waiting, and the app tries again several times before it shows it as not sent.",
  },
]

export function Faq() {
  return (
    <LandingSection labelledBy="questions">
      <TwoToneTitle id="questions" lead="Common questions" />
      <Accordion className="mx-auto max-w-3xl rounded-none border-0 motion-reduce:**:data-[slot=accordion-content]:animate-none">
        {QUESTIONS.map(({ question, answer }) => (
          <AccordionItem
            key={question}
            value={question}
            className="border-b data-open:bg-transparent"
          >
            <AccordionTrigger className="items-center rounded-2xl px-2 py-5 text-lg focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-inset">
              {question}
            </AccordionTrigger>
            <AccordionContent className="max-w-xl px-0 pb-6 text-base text-pretty text-muted-foreground">
              {answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </LandingSection>
  )
}
