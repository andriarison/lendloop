"use client"

import { ToolboxIcon } from "@phosphor-icons/react"
import { useQuery } from "convex/react"

import { CardGridSkeleton } from "@/components/card-grid-skeleton"
import { EmptyState } from "@/components/empty-state"
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item"
import { api } from "@/convex/_generated/api"
import { getToday } from "@/lib/dates"

import { CATEGORY_ICONS, CATEGORY_LABELS } from "./tool-options"

export function PublicToolList() {
  const tools = useQuery(api.tools.listPublic, { today: getToday() })

  return (
    <section aria-labelledby="available-tools" className="flex flex-col gap-4">
      <h2 id="available-tools" className="text-xl font-semibold">
        Available now
      </h2>
      {!tools && <CardGridSkeleton />}
      {tools?.length === 0 && (
        <EmptyState
          icon={ToolboxIcon}
          title="No tools available today"
          description="Sign in to list the first one, or check back tomorrow."
        />
      )}
      {tools && tools.length > 0 && (
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map(({ name, category }, index) => {
            const CategoryIcon = CATEGORY_ICONS[category]
            return (
              <Item key={index} variant="outline" render={<li />}>
                <ItemMedia variant="icon">
                  <CategoryIcon aria-hidden />
                </ItemMedia>
                <ItemContent>
                  <ItemTitle>{name}</ItemTitle>
                  <ItemDescription>{CATEGORY_LABELS[category]}</ItemDescription>
                </ItemContent>
              </Item>
            )
          })}
        </ul>
      )}
    </section>
  )
}
