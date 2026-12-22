import type { ToolPart } from "./tool-parts"

// A quarter turn stands a rod up, with its end pointing at the ceiling.
const upright = { shape: "rod", roll: 90 } as const
const gripBox = { shape: "box", material: "charcoal" } as const
const metalBox = { shape: "box", material: "metal" } as const
const metalRod = { shape: "rod", material: "metal" } as const

export const POT: ToolPart[] = [
  { ...upright, material: "accent", width: 3.6, height: 6, y: -1.2 },
  { ...upright, material: "metal", width: 0.35, height: 6.3, y: 0.75 },
  {
    ...upright,
    material: "metal",
    width: 0.8,
    height: 5.8,
    endHeight: 2.4,
    y: 1.3,
  },
  { ...upright, material: "charcoal", width: 0.8, height: 1.2, y: 2.05 },
  { ...gripBox, width: 1.6, height: 0.55, depth: 1.8, x: -3.6, y: -0.2 },
  { ...gripBox, width: 1.6, height: 0.55, depth: 1.8, x: 3.6, y: -0.2 },
]

const PRESS_SIDE = {
  shape: "box",
  material: "accent",
  width: 0.5,
  height: 5,
  depth: 3.4,
} as const

export const PASTA_MACHINE: ToolPart[] = [
  { ...metalBox, width: 6.6, height: 0.5, depth: 4.2, x: -0.6, y: -2.8 },
  { ...PRESS_SIDE, x: -3.4 },
  { ...PRESS_SIDE, x: 2.2 },
  { ...metalRod, width: 5.4, height: 1.5, x: -0.6, y: 0.7, z: 0.8 },
  { ...metalRod, width: 5.4, height: 1.5, x: -0.6, y: 0.7, z: -0.8 },
  { ...metalBox, width: 5.4, height: 0.3, depth: 2.4, x: -0.6, y: 2.3 },
  { ...gripBox, width: 5.4, height: 1.6, depth: 1.8, x: -0.6, y: -1.4 },
  { ...metalRod, width: 1.6, height: 0.4, x: 3.2, y: 0.7 },
  { ...metalBox, width: 0.4, height: 2.6, depth: 0.5, x: 4, y: -0.4 },
  { shape: "rod", material: "wood", width: 1.4, height: 0.8, x: 4.8, y: -1.5 },
]
