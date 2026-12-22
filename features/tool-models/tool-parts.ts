import { PLANT, POT, TENT } from "./home-parts"
import type { Material } from "./materials"
import { DRILL, HAMMER, LADDER, TOOLBOX } from "./workshop-parts"

// A rod lies along its width, and its height is its diameter.
export type ToolPart = {
  shape: "box" | "rod"
  material: Material | "accent"
  width: number
  height: number
  depth?: number
  endHeight?: number
  sides?: number
  x?: number
  y?: number
  z?: number
  roll?: number
}

export type ToolShape = {
  parts: ToolPart[]
  // Half the height of the square that holds the tool at any angle.
  extent: number
}

export const TOOL_SHAPES = {
  drill: { parts: DRILL, extent: 6.6 },
  toolbox: { parts: TOOLBOX, extent: 5.4 },
  hammer: { parts: HAMMER, extent: 5.4 },
  ladder: { parts: LADDER, extent: 7.2 },
  pot: { parts: POT, extent: 5.2 },
  tent: { parts: TENT, extent: 5.2 },
  plant: { parts: PLANT, extent: 5.4 },
} satisfies Record<string, ToolShape>

export type ToolName = keyof typeof TOOL_SHAPES
