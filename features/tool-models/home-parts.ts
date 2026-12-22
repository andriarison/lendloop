import type { ToolPart } from "./tool-parts"

// A quarter turn stands a rod up, with its end pointing at the ceiling.
const upright = { shape: "rod", roll: 90 } as const
const gripBox = { shape: "box", material: "charcoal" } as const
const leaf = { shape: "box", material: "leaf", depth: 1.1 } as const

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

export const TENT: ToolPart[] = [
  {
    shape: "rod",
    material: "accent",
    sides: 3,
    width: 6.6,
    height: 6.6,
    y: -0.6,
  },
  {
    shape: "rod",
    material: "charcoal",
    sides: 3,
    width: 0.3,
    height: 4.2,
    x: 3.25,
    y: -1.2,
  },
  {
    shape: "box",
    material: "wood",
    width: 7.4,
    height: 0.3,
    depth: 6.4,
    y: -2.35,
  },
  { shape: "rod", material: "metal", width: 7.4, height: 0.3, y: 2.6 },
]

export const PLANT: ToolPart[] = [
  {
    ...upright,
    material: "clay",
    width: 3.2,
    height: 2.8,
    endHeight: 4,
    y: -2.6,
  },
  { ...upright, material: "clay", width: 0.7, height: 4.5, y: -1 },
  { ...upright, material: "charcoal", width: 0.2, height: 3.9, y: -0.6 },
  { ...leaf, width: 0.45, height: 4.6, y: 1.6 },
  { ...leaf, width: 0.5, height: 3.8, x: -1.1, y: 1, roll: 32 },
  { ...leaf, width: 0.5, height: 3.8, x: 1.1, y: 1, roll: -32 },
  { ...leaf, width: 0.5, height: 2.8, x: -1.5, y: 0, roll: 62 },
  { ...leaf, width: 0.5, height: 2.8, x: 1.5, y: 0, roll: -62 },
]
