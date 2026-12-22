"use client"

import { cn } from "cn"

import { trackScroll } from "@/lib/scroll-progress"

import styles from "./landing.module.css"
import scrollStyles from "./scroll.module.css"

const WEEK = [
  { weekday: "Mon", day: "8" },
  { weekday: "Tue", day: "9" },
  { weekday: "Wed", day: "10" },
  { weekday: "Thu", day: "11" },
  { weekday: "Fri", day: "12", isBooked: true },
  { weekday: "Sat", day: "13", isBooked: true },
  { weekday: "Sun", day: "14", isBooked: true },
]

export function BookedWeek() {
  return (
    <div
      ref={trackScroll}
      className="flex flex-col gap-6 rounded-3xl bg-background px-4 pt-4 pb-8 sm:px-8 sm:pt-6"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="font-medium">Cordless drill</p>
        <p className="text-sm text-muted-foreground">Booked: Jun 12 – 14</p>
      </div>
      <div className={styles.stage}>
        <ol
          className={cn(
            styles.week,
            scrollStyles.week,
            "grid grid-cols-7 gap-2 sm:gap-3"
          )}
        >
          {WEEK.map(({ weekday, day, isBooked }) => (
            <li
              key={day}
              className={cn(
                styles.day,
                "flex flex-col items-center gap-1 py-4 text-sm tabular-nums sm:py-7",
                isBooked
                  ? [styles.bookedDay, "bg-primary text-primary-foreground"]
                  : "bg-secondary"
              )}
            >
              <span className="text-xs">{weekday}</span>
              <span className="text-lg font-semibold">{day}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}
