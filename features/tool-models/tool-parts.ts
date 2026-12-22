import { SANDER, SAW, WRENCH } from "./hand-tool-parts"
import { PASTA_MACHINE, POT } from "./home-parts"
import type { Material } from "./materials"
import { LANTERN, PLANT, SHOVEL, TENT, TRIMMER } from "./outdoor-parts"
import { BELL, CLOCK, ENVELOPE, HOUSE, KEY, PADLOCK } from "./sign-parts"
import { DRILL, HAMMER, LADDER, TOOLBOX } from "./workshop-parts"

// A rod lies along its width, and its height is its diameter.
// A ring stands upright, and its height is the thickness of its tube.
export type ToolPart = {
  shape: "box" | "rod" | "ring"
  material: Material | "accent"
  width: number
  height: number
  depth?: number
  endHeight?: number
  sides?: number
  arc?: number
  x?: number
  y?: number
  z?: number
  roll?: number
  yaw?: number
}

export type ToolShape = {
  parts: ToolPart[]
  // Half the height of the square that holds the tool at any angle.
  extent: number
  // Degrees that a long tool leans, to fill that square.
  lean?: number
}

export const TOOL_SHAPES = {
  drill: { parts: DRILL, extent: 6.6 },
  toolbox: { parts: TOOLBOX, extent: 5.4 },
  hammer: { parts: HAMMER, extent: 5, lean: -24 },
  ladder: { parts: LADDER, extent: 7.2 },
  pot: { parts: POT, extent: 5.2 },
  tent: { parts: TENT, extent: 5.2 },
  plant: { parts: PLANT, extent: 5.4 },
  wrench: { parts: WRENCH, extent: 5.4, lean: -36 },
  saw: { parts: SAW, extent: 5.5, lean: -26 },
  sander: { parts: SANDER, extent: 5 },
  pastaMachine: { parts: PASTA_MACHINE, extent: 5.4 },
  trimmer: { parts: TRIMMER, extent: 6.4, lean: -24 },
  shovel: { parts: SHOVEL, extent: 6, lean: -34 },
  lantern: { parts: LANTERN, extent: 5.4 },
  clock: { parts: CLOCK, extent: 5.8 },
  bell: { parts: BELL, extent: 5.4 },
  envelope: { parts: ENVELOPE, extent: 4.8, lean: 8 },
  padlock: { parts: PADLOCK, extent: 5.6 },
  house: { parts: HOUSE, extent: 6 },
  key: { parts: KEY, extent: 5.2, lean: -28 },
} satisfies Record<string, ToolShape>

export type ToolName = keyof typeof TOOL_SHAPES
