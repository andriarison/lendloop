import { CheckCircleIcon, ClockIcon, WarningIcon } from "@phosphor-icons/react"

import {
  describeActivity,
  isActivityProblem,
  isActivityWaiting,
  type LoanActivityEntry,
} from "./loan-labels"

function ActivityIcon({ entry }: { entry: LoanActivityEntry }) {
  if (isActivityProblem(entry)) {
    return <WarningIcon aria-hidden className="shrink-0 text-destructive" />
  }
  if (isActivityWaiting(entry)) {
    return <ClockIcon aria-hidden className="shrink-0" />
  }
  return <CheckCircleIcon aria-hidden className="shrink-0 text-primary" />
}

export function LoanActivity({ entries }: { entries: LoanActivityEntry[] }) {
  if (entries.length === 0) return null

  return (
    <ul
      aria-label="Automation activity"
      className="flex flex-col gap-1 text-muted-foreground"
    >
      {entries.map((entry) => (
        <li key={entry.id} className="flex items-center gap-2">
          <ActivityIcon entry={entry} />
          {describeActivity(entry)}
        </li>
      ))}
    </ul>
  )
}
