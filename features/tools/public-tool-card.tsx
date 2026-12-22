"use client"

import { cn } from "cn"

import { ToolModel } from "@/features/tool-models/tool-model"
import { trackScroll } from "@/lib/scroll-progress"

import styles from "./public-tool-card.module.css"
import {
  CATEGORY_ICONS,
  CATEGORY_LABELS,
  type ToolCategory,
} from "./tool-options"
import { getToolPicture } from "./tool-picture"

const CARD_TURN = -28

type PublicToolCardProps = { name: string; category: ToolCategory }

export function PublicToolCard({ name, category }: PublicToolCardProps) {
  const CategoryIcon = CATEGORY_ICONS[category]

  return (
    <li ref={trackScroll} data-spin-area className={styles.slot}>
      <div
        className={cn(
          styles.card,
          "flex h-full flex-col rounded-3xl border bg-card p-2"
        )}
      >
        <div
          className={cn(
            styles.stage,
            "relative flex justify-center rounded-2xl bg-muted py-3 sm:py-5"
          )}
        >
          <ToolModel
            tool={getToolPicture(name, category)}
            turn={CARD_TURN}
            className={cn(styles.model, "relative size-28 sm:size-40")}
          />
        </div>
        <div className="flex flex-col gap-1 p-3">
          <h3 className="font-medium text-balance">{name}</h3>
          <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <CategoryIcon aria-hidden className="size-4 shrink-0" />
            {CATEGORY_LABELS[category]}
          </p>
        </div>
      </div>
    </li>
  )
}
