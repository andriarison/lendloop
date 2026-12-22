import type { ToolPart } from "./tool-parts"

const accentRod = { shape: "rod", material: "accent" } as const
const accentBox = { shape: "box", material: "accent" } as const
const gripRod = { shape: "rod", material: "charcoal" } as const
const gripBox = { shape: "box", material: "charcoal" } as const
const metalRod = { shape: "rod", material: "metal" } as const
const metalBox = { shape: "box", material: "metal" } as const

export const DRILL: ToolPart[] = [
  { ...accentRod, width: 5.2, height: 2.9, x: 0.7, y: 2.4 },
  { ...gripRod, width: 0.9, height: 2.5, x: 3.6, y: 2.4 },
  { ...gripRod, width: 0.4, height: 3.05, x: 1.9, y: 2.4 },
  { ...gripRod, width: 0.9, height: 1.9, endHeight: 2.6, x: -2.2, y: 2.4 },
  { ...metalRod, width: 1.7, height: 1, endHeight: 1.6, x: -3.4, y: 2.4 },
  { ...metalRod, width: 2.4, height: 0.2, endHeight: 0.4, x: -5.3, y: 2.4 },
  { ...gripBox, width: 1.7, height: 4.6, depth: 1.5, x: 1.6, y: -0.6, roll: 8 },
  { ...metalBox, width: 0.5, height: 1, depth: 0.6, x: 0.6, y: 0.4 },
  { ...gripBox, width: 3.6, height: 0.6, depth: 2.3, x: 1.6, y: -2.7 },
  { ...accentBox, width: 3.5, height: 1.4, depth: 2.2, x: 1.6, y: -3.6 },
]

export const TOOLBOX: ToolPart[] = [
  { ...accentBox, width: 8, height: 3.6, depth: 4, y: -1.8 },
  { ...gripBox, width: 8.3, height: 1.1, depth: 4.3, y: 0.5 },
  { ...metalBox, width: 0.9, height: 1.3, depth: 0.4, x: -2.4, z: 2.15 },
  { ...metalBox, width: 0.9, height: 1.3, depth: 0.4, x: 2.4, z: 2.15 },
  { ...gripBox, width: 0.6, height: 1.6, depth: 0.6, x: -1.9, y: 1.7 },
  { ...gripBox, width: 0.6, height: 1.6, depth: 0.6, x: 1.9, y: 1.7 },
  { ...metalRod, width: 4.8, height: 0.75, y: 2.6 },
]

export const HAMMER: ToolPart[] = [
  { shape: "box", material: "wood", width: 0.9, height: 5, depth: 0.7, y: 0.6 },
  { ...accentBox, width: 1.15, height: 3.4, depth: 0.95, y: -2.8 },
  { ...metalBox, width: 1.7, height: 1.5, depth: 1.4, y: 3.2 },
  { ...metalRod, width: 1.3, height: 1.1, x: -1.4, y: 3.2 },
  { ...metalRod, width: 0.8, height: 1.7, x: -2.3, y: 3.2 },
  { ...metalBox, width: 2, height: 0.6, depth: 1.2, x: 1.5, y: 3.1, roll: -18 },
]

const RAIL = { ...accentBox, width: 0.7, height: 12, depth: 1 }
const FOOT = { ...gripBox, width: 0.95, height: 0.7, depth: 1.25, y: -6 }
const RUNG = { ...metalRod, width: 3.8, height: 0.5 }

export const LADDER: ToolPart[] = [
  { ...RAIL, x: -1.9 },
  { ...RAIL, x: 1.9 },
  { ...FOOT, x: -1.9 },
  { ...FOOT, x: 1.9 },
  { ...RUNG, y: 4.5 },
  { ...RUNG, y: 2.7 },
  { ...RUNG, y: 0.9 },
  { ...RUNG, y: -0.9 },
  { ...RUNG, y: -2.7 },
  { ...RUNG, y: -4.5 },
]
