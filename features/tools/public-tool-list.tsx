"use client"

import { ToolboxIcon } from "@phosphor-icons/react"
import { useQuery } from "convex/react"

import { CardGridSkeleton } from "@/components/card-grid-skeleton"
import { EmptyState } from "@/components/empty-state"
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemTitle,
} from "@/components/ui/item"
import { api } from "@/convex/_generated/api"
import { ToolModel } from "@/features/tool-models/tool-model"
import type { ToolName } from "@/features/tool-models/tool-parts"
import { getToday } from "@/lib/dates"

import styles from "./public-tool-list.module.css"
import { CATEGORY_LABELS, type ToolCategory } from "./tool-options"

const CARD_TURN = -36

const CATEGORY_MODELS: Record<ToolCategory, ToolName> = {
  power_tools: "drill",
  hand_tools: "hammer",
  garden: "plant",
  kitchen: "pot",
  camping: "tent",
  other: "toolbox",
}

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
          {tools.map(({ name, category }, index) => (
            <Item
              key={index}
              variant="outline"
              data-spin-area
              className={styles.card}
              render={<li />}
            >
              <ToolModel
                tool={CATEGORY_MODELS[category]}
                turn={CARD_TURN}
                className="size-24 shrink-0"
              />
              <ItemContent>
                <ItemTitle className="text-base">{name}</ItemTitle>
                <ItemDescription>{CATEGORY_LABELS[category]}</ItemDescription>
              </ItemContent>
            </Item>
          ))}
        </ul>
      )}
    </section>
  )
}
