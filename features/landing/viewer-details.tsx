"use client"

import { CheckIcon, MinusIcon } from "@phosphor-icons/react"
import { cn } from "cn"

const DETAILS = [
  "Tool name and category",
  "Condition and description",
  "Lender’s name",
  "Booked dates",
  "Borrower’s name",
  "Email addresses",
]

export function ViewerDetails({ visibleCount }: { visibleCount: number }) {
  return (
    <ul className="flex flex-col divide-y">
      {DETAILS.map((detail, index) => {
        const isVisible = index < visibleCount
        const VisibilityIcon = isVisible ? CheckIcon : MinusIcon
        return (
          <li
            key={detail}
            className={cn(
              "flex items-center justify-between gap-4 py-3",
              !isVisible && "text-muted-foreground"
            )}
          >
            {detail}
            <span className="flex items-center gap-2 text-sm">
              {isVisible ? "Visible" : "Hidden"}
              <VisibilityIcon aria-hidden className="size-4" />
            </span>
          </li>
        )
      })}
    </ul>
  )
}
