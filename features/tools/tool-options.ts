import {
  CampfireIcon,
  CookingPotIcon,
  HammerIcon,
  type Icon,
  LightningIcon,
  PlantIcon,
  ToolboxIcon,
} from "@phosphor-icons/react"
import type { FunctionReturnType } from "convex/server"

import type { api } from "@/convex/_generated/api"
import { TOOL_CATEGORIES, TOOL_CONDITIONS } from "@/convex/constants"

export type Tool = FunctionReturnType<typeof api.tools.list>[number]
export type ToolCategory = (typeof TOOL_CATEGORIES)[number]
export type ToolCondition = (typeof TOOL_CONDITIONS)[number]

export const CATEGORY_LABELS: Record<ToolCategory, string> = {
  power_tools: "Power tools",
  hand_tools: "Hand tools",
  garden: "Garden",
  kitchen: "Kitchen",
  camping: "Camping",
  other: "Other",
}

export const CATEGORY_ICONS: Record<ToolCategory, Icon> = {
  power_tools: LightningIcon,
  hand_tools: HammerIcon,
  garden: PlantIcon,
  kitchen: CookingPotIcon,
  camping: CampfireIcon,
  other: ToolboxIcon,
}

export const CONDITION_LABELS: Record<ToolCondition, string> = {
  like_new: "Like new",
  good: "Good",
  fair: "Fair",
}
