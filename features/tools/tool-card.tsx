import {
  CalendarBlankIcon,
  SealCheckIcon,
  UserIcon,
} from "@phosphor-icons/react"
import type { ReactNode } from "react"

import { Badge } from "@/components/ui/badge"
import { formatDateRange } from "@/lib/dates"

import {
  CATEGORY_ICONS,
  CATEGORY_LABELS,
  CONDITION_LABELS,
  type Tool,
} from "./tool-options"
import { ToolStage } from "./tool-stage"

type ToolCardProps = { tool: Tool; actions?: ReactNode }

export function ToolCard({ tool, actions }: ToolCardProps) {
  const CategoryIcon = CATEGORY_ICONS[tool.category]
  const bookedDates = tool.bookedRanges
    .map(({ startDate, endDate }) => formatDateRange(startDate, endDate))
    .join(", ")

  return (
    <article
      data-spin-area
      className="flex h-full flex-col rounded-3xl border bg-card p-2 text-sm text-card-foreground"
    >
      <div className="relative">
        <ToolStage
          name={tool.name}
          category={tool.category}
          className="py-3"
          modelClassName="size-36"
        />
        <Badge
          variant="outline"
          className="absolute end-2 top-2 border-transparent bg-card"
        >
          <span
            aria-hidden
            className={
              tool.isAvailable
                ? "size-1.5 rounded-full bg-brand"
                : "size-1.5 rounded-full border border-muted-foreground"
            }
          />
          {tool.isAvailable ? "Available" : "On loan"}
        </Badge>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-3">
        <div className="flex flex-col gap-1">
          <h2 className="text-base font-medium wrap-anywhere">{tool.name}</h2>
          <p className="flex items-center gap-1.5 text-muted-foreground">
            <CategoryIcon aria-hidden className="size-4 shrink-0" />
            {CATEGORY_LABELS[tool.category]},{" "}
            {CONDITION_LABELS[tool.condition].toLowerCase()} condition
          </p>
        </div>
        {tool.description && (
          <p className="text-pretty wrap-anywhere">{tool.description}</p>
        )}
        <div className="mt-auto flex flex-col gap-1.5 text-muted-foreground">
          {bookedDates && (
            <p className="flex items-start gap-1.5">
              <CalendarBlankIcon
                aria-hidden
                className="mt-0.5 size-4 shrink-0"
              />
              Booked: {bookedDates}
            </p>
          )}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
            <p className="flex items-center gap-1.5">
              <UserIcon aria-hidden className="size-4 shrink-0" />
              {tool.isMine ? "Listed by you" : `Listed by ${tool.ownerName}`}
            </p>
            {tool.isTrustedLender && (
              <Badge variant="outline">
                <SealCheckIcon
                  aria-hidden
                  data-icon="inline-start"
                  className="text-brand"
                />
                Trusted Lender
              </Badge>
            )}
          </div>
        </div>
        {actions && (
          <div className="flex flex-wrap gap-2 pt-1 *:grow">{actions}</div>
        )}
      </div>
    </article>
  )
}
