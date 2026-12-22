import { SealCheckIcon } from "@phosphor-icons/react"
import type { ReactNode } from "react"

import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { formatDateRange } from "@/lib/dates"

import { CATEGORY_LABELS, CONDITION_LABELS, type Tool } from "./tool-options"

type ToolCardProps = { tool: Tool; actions?: ReactNode }

export function ToolCard({ tool, actions }: ToolCardProps) {
  const bookedDates = tool.bookedRanges
    .map(({ startDate, endDate }) => formatDateRange(startDate, endDate))
    .join(", ")

  return (
    <Card size="sm" className="h-full">
      <CardHeader>
        <CardTitle>
          <h2 className="wrap-anywhere">{tool.name}</h2>
        </CardTitle>
        <CardDescription>
          {CATEGORY_LABELS[tool.category]},{" "}
          {CONDITION_LABELS[tool.condition].toLowerCase()} condition
        </CardDescription>
        <CardAction>
          <Badge variant={tool.isAvailable ? "secondary" : "outline"}>
            {tool.isAvailable ? "Available" : "On loan"}
          </Badge>
        </CardAction>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col gap-3">
        {tool.description && (
          <p className="wrap-anywhere">{tool.description}</p>
        )}
        <p className="flex flex-wrap items-center gap-2 text-muted-foreground">
          {tool.isMine ? "Listed by you" : `Listed by ${tool.ownerName}`}
          {tool.isTrustedLender && (
            <Badge variant="outline">
              <SealCheckIcon aria-hidden data-icon="inline-start" />
              Trusted Lender
            </Badge>
          )}
        </p>
        {bookedDates && (
          <p className="text-muted-foreground">Booked: {bookedDates}</p>
        )}
      </CardContent>
      {actions && (
        <CardFooter className="flex-wrap gap-2">{actions}</CardFooter>
      )}
    </Card>
  )
}
