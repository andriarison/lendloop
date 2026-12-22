"use client"

import { BellIcon, CheckIcon, type Icon } from "@phosphor-icons/react"

import { Badge } from "@/components/ui/badge"

import styles from "./scroll.module.css"

type LateDay = { day: string; label: string; icon: Icon }

const LATE_DAYS: LateDay[] = [
  { day: "Jun 15", label: "One reminder", icon: BellIcon },
  { day: "Jun 16", label: "One reminder", icon: BellIcon },
  { day: "Jun 17", label: "Returned", icon: CheckIcon },
]

export function ReminderDays() {
  return (
    <ol
      className={`${styles.sequence} flex flex-col divide-y rounded-4xl bg-background px-5 py-2`}
    >
      {LATE_DAYS.map(({ day, label, icon: DayIcon }) => (
        <li key={day} className="flex items-center justify-between gap-4 py-3">
          <span className="tabular-nums">{day}</span>
          <Badge variant="secondary">
            <DayIcon data-icon="inline-start" />
            {label}
          </Badge>
        </li>
      ))}
    </ol>
  )
}
