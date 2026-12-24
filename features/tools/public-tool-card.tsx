"use client"

import { cn } from "cn"

import type { ToolCategory } from "@/convex/constants"
import { ToolStage } from "@/features/tool-models/tool-stage"
import { trackScroll } from "@/lib/scroll-progress"

import styles from "./public-tool-card.module.css"
import { CATEGORY_ICONS, CATEGORY_LABELS } from "./tool-options"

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
        <ToolStage
          name={name}
          category={category}
          className="py-3 sm:py-5"
          modelClassName="size-28 sm:size-40"
        />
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
