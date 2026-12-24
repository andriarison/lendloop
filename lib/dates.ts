const ISO_DATE_LENGTH = "YYYY-MM-DD".length

const dayFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  timeZone: "UTC",
})

export function getToday(): string {
  return new Date().toISOString().slice(0, ISO_DATE_LENGTH)
}

export function formatDay(date: string): string {
  return dayFormatter.format(new Date(date))
}

export function formatDateRange(startDate: string, endDate: string): string {
  // Node and browsers put different spaces around the dash, which breaks hydration.
  return dayFormatter
    .formatRange(new Date(startDate), new Date(endDate))
    .replace(/\s*–\s*/u, " – ")
}
