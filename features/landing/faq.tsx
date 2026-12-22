"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

import { LandingSection } from "./landing-section"
import { QUESTIONS } from "./questions"
import { TwoToneTitle } from "./two-tone-title"

export function Faq() {
  return (
    <LandingSection labelledBy="questions">
      <TwoToneTitle id="questions" lead="Common questions" />
      <Accordion
        hiddenUntilFound
        className="mx-auto max-w-3xl rounded-none border-0 motion-reduce:**:data-[slot=accordion-content]:animate-none"
      >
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
