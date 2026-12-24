"use client"

import { cn } from "cn"

import { ToolModel } from "@/features/tool-models/tool-model"

import type { ToolCategory } from "./tool-options"
import { getToolPicture } from "./tool-picture"
import styles from "./tool-stage.module.css"

const STAGE_TURN = -28

type ToolStageProps = {
  name: string
  category: ToolCategory
  className?: string
  modelClassName?: string
}

export function ToolStage({
  name,
  category,
  className,
  modelClassName,
}: ToolStageProps) {
  return (
    <div
      className={cn(
        styles.stage,
        "relative flex shrink-0 items-center justify-center rounded-2xl bg-muted",
        className
      )}
    >
      <ToolModel
        tool={getToolPicture(name, category)}
        turn={STAGE_TURN}
        className={cn(styles.model, "relative", modelClassName)}
      />
    </div>
  )
}
