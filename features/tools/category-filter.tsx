"use client"

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { TOOL_CATEGORIES } from "@/convex/constants"

import { CATEGORY_LABELS, type ToolCategory } from "./tool-options"

const ALL_CATEGORIES = "all"

type CategoryFilterProps = {
  value: ToolCategory | null
  onChange: (category: ToolCategory | null) => void
}

export function CategoryFilter({ value, onChange }: CategoryFilterProps) {
  function handleChange([next]: string[]) {
    onChange(TOOL_CATEGORIES.find((category) => category === next) ?? null)
  }

  return (
    <ToggleGroup
      aria-label="Filter by category"
      variant="outline"
      spacing={1}
      className="flex-wrap"
      value={[value ?? ALL_CATEGORIES]}
      onValueChange={handleChange}
    >
      <ToggleGroupItem value={ALL_CATEGORIES}>All</ToggleGroupItem>
      {TOOL_CATEGORIES.map((category) => (
        <ToggleGroupItem key={category} value={category}>
          {CATEGORY_LABELS[category]}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  )
}
