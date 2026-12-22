import type { ToolPart } from "./tool-parts"

const upright = { shape: "rod", roll: 90 } as const
const leaf = { shape: "box", material: "leaf", depth: 1.1 } as const
const metalBox = { shape: "box", material: "metal" } as const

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

const TOOTH = { ...metalBox, width: 0.45, height: 1.8, depth: 0.2, y: -0.8 }

export const TRIMMER: ToolPart[] = [
  { ...metalBox, width: 8, height: 0.7, depth: 0.35, x: -3, y: -0.8 },
  { ...TOOTH, x: -6.2 },
  { ...TOOTH, x: -5.1 },
  { ...TOOTH, x: -4 },
  { ...TOOTH, x: -2.9 },
  { ...TOOTH, x: -1.8 },
  { ...TOOTH, x: -0.7 },
  {
    shape: "box",
    material: "accent",
    width: 4.2,
    height: 2.4,
    depth: 2.2,
    x: 2.6,
    y: -0.5,
  },
  { shape: "ring", material: "charcoal", width: 3, height: 0.8, x: 5.2 },
  {
    shape: "ring",
    material: "charcoal",
    width: 3.4,
    height: 0.6,
    arc: 190,
    x: 1.2,
    y: 0.4,
    yaw: 90,
  },
]

export const SHOVEL: ToolPart[] = [
  { ...upright, material: "wood", width: 7.4, height: 0.6, y: 0.9 },
  { shape: "ring", material: "accent", width: 1.9, height: 0.6, y: 5.3 },
  { ...upright, material: "charcoal", width: 1.6, height: 0.9, y: -2.2 },
  { ...metalBox, width: 3, height: 2.8, depth: 0.4, y: -3.8 },
  {
    ...upright,
    material: "metal",
    width: 1.5,
    height: 0.5,
    endHeight: 0.6,
    y: -3.4,
    z: 0.25,
  },
  { ...metalBox, width: 2.1, height: 2.1, depth: 0.38, y: -5.1, roll: 45 },
]

export const LANTERN: ToolPart[] = [
  { ...upright, material: "charcoal", width: 1.4, height: 4.6, y: -3.2 },
  { ...upright, material: "amber", width: 3.2, height: 3, y: -0.9 },
  { ...upright, material: "metal", width: 3.4, height: 0.3, x: -1.8, y: -0.9 },
  { ...upright, material: "metal", width: 3.4, height: 0.3, x: 1.8, y: -0.9 },
  { ...upright, material: "metal", width: 3.4, height: 0.3, y: -0.9, z: 1.8 },
  { ...upright, material: "metal", width: 3.4, height: 0.3, y: -0.9, z: -1.8 },
  { ...upright, material: "accent", width: 0.7, height: 4.6, y: 1 },
  {
    ...upright,
    material: "accent",
    width: 1.1,
    height: 4,
    endHeight: 1.6,
    y: 1.8,
  },
  {
    shape: "ring",
    material: "metal",
    width: 4,
    height: 0.3,
    arc: 200,
    y: 1.6,
  },
]
