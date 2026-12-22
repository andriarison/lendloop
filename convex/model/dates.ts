import { MS_PER_DAY } from "../constants"

const ISO_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/
const ISO_DATE_LENGTH = "YYYY-MM-DD".length

export type DateRange = { startDate: string; endDate: string }

export function toIsoDate(timestamp: number): string {
  return new Date(timestamp).toISOString().slice(0, ISO_DATE_LENGTH)
}

export function isIsoDate(value: string): boolean {
  if (!ISO_DATE_PATTERN.test(value)) return false
  const timestamp = Date.parse(value)
  return !Number.isNaN(timestamp) && toIsoDate(timestamp) === value
}

export function daysBetween(from: string, to: string): number {
  return Math.round((Date.parse(to) - Date.parse(from)) / MS_PER_DAY)
}

export function rangesOverlap(a: DateRange, b: DateRange): boolean {
  return a.startDate <= b.endDate && b.startDate <= a.endDate
}
