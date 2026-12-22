"use client"

import { EyeIcon, EyeSlashIcon } from "@phosphor-icons/react"
import { cn } from "cn"
import type { CSSProperties } from "react"

import { REDACTED_WIDTHS } from "./constants"
import styles from "./landing.module.css"

const DETAILS = [
  { label: "Tool name and category", example: "Cordless drill" },
  { label: "Condition and description", example: "Like new, 18 V" },
  { label: "Lender’s name", example: "Maya" },
  { label: "Booked dates", example: "Jun 12 – 14" },
  { label: "Borrower’s name", example: "Theo" },
  { label: "Email addresses" },
]

export function ViewerDetails({ visibleCount }: { visibleCount: number }) {
  return (
    <ul className="flex flex-col divide-y">
      {DETAILS.map(({ label, example }, index) => {
        const isVisible = index < visibleCount
        const VisibilityIcon = isVisible ? EyeIcon : EyeSlashIcon
        return (
          <li
            key={label}
            style={{ "--order": index } as CSSProperties}
            className="flex min-h-18 items-center justify-between gap-4 py-3"
          >
            <span className="flex min-w-0 flex-col gap-1">
              <span className="text-sm text-muted-foreground">{label}</span>
              {isVisible ? (
                <span
                  className={cn(styles.uncovered, "w-fit px-1 font-medium")}
                >
                  {example}
                </span>
              ) : (
                <span
                  aria-hidden
                  style={{ width: `${REDACTED_WIDTHS[index]}rem` }}
                  className="my-1 h-4 rounded-md bg-foreground/15"
                />
              )}
            </span>
            <span
              className={cn(
                "flex shrink-0 items-center gap-2 text-sm",
                !isVisible && "text-muted-foreground"
              )}
            >
              {isVisible ? "Visible" : "Hidden"}
              <VisibilityIcon aria-hidden className="size-4" />
            </span>
          </li>
        )
      })}
    </ul>
  )
}
