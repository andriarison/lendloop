"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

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
    <section
      aria-labelledby="questions"
      className="grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-16"
    >
      <h2
        id="questions"
        className="text-3xl font-semibold tracking-tight text-balance"
      >
        Common questions
      </h2>
      <Accordion className="motion-reduce:**:data-[slot=accordion-content]:animate-none">
        {QUESTIONS.map(({ question, answer }) => (
          <AccordionItem key={question} value={question}>
            <AccordionTrigger className="rounded-2xl text-base focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-inset">
              {question}
            </AccordionTrigger>
            <AccordionContent className="text-base text-pretty">
              {answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  )
}
