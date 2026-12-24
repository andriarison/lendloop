const ISO_DATE_LENGTH = "YYYY-MM-DD".length

const dayFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  timeZone: "UTC",
})

const DASH_WITH_UNEVEN_SPACES = /\s*–\s*/u

export function getToday(): string {
  return new Date().toISOString().slice(0, ISO_DATE_LENGTH)
}

export function formatDay(date: string): string {
  return dayFormatter.format(new Date(date))
}

export function formatDateRange(startDate: string, endDate: string): string {
  return dayFormatter
    .formatRange(new Date(startDate), new Date(endDate))
    .replace(DASH_WITH_UNEVEN_SPACES, " – ")
}
