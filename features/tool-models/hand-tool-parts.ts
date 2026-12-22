import type { ToolPart } from "./tool-parts"

const metalBox = { shape: "box", material: "metal" } as const
const gripBox = { shape: "box", material: "charcoal" } as const
const accentBox = { shape: "box", material: "accent" } as const

export const WRENCH: ToolPart[] = [
  { ...metalBox, width: 1, height: 6.6, depth: 0.6 },
  { ...accentBox, width: 1.25, height: 3.4, depth: 0.85 },
  { shape: "ring", material: "metal", width: 2.1, height: 1, y: 4.1 },
  {
    shape: "ring",
    material: "metal",
    width: 2.4,
    height: 1.1,
    arc: 250,
    y: -4.3,
  },
]

const TOOTH = {
  ...metalBox,
  width: 0.7,
  height: 0.7,
  depth: 0.16,
  y: -1,
  roll: 45,
}

export const SAW: ToolPart[] = [
  { ...metalBox, width: 8.4, height: 2, depth: 0.22, x: -1.8 },
  { ...TOOTH, x: -5.5 },
  { ...TOOTH, x: -4.5 },
  { ...TOOTH, x: -3.5 },
  { ...TOOTH, x: -2.5 },
  { ...TOOTH, x: -1.5 },
  { ...TOOTH, x: -0.5 },
  { ...TOOTH, x: 0.5 },
  { ...TOOTH, x: 1.5 },
  {
    ...accentBox,
    width: 1.6,
    height: 3,
    depth: 0.9,
    x: 2.8,
    y: -0.2,
    roll: 12,
  },
  { shape: "ring", material: "accent", width: 3, height: 1, x: 4.2, y: -0.3 },
]

export const SANDER: ToolPart[] = [
  { ...gripBox, width: 6, height: 0.7, depth: 4.2, y: -3.2 },
  { ...metalBox, width: 6.2, height: 0.25, depth: 4.4, y: -3.65 },
  { ...accentBox, width: 5.2, height: 2, depth: 3.4, y: -1.9 },
  {
    shape: "rod",
    material: "accent",
    roll: 90,
    width: 2.8,
    height: 3.4,
    endHeight: 2.6,
    x: -0.8,
    y: 0.3,
  },
  {
    shape: "rod",
    material: "charcoal",
    width: 5.8,
    height: 1.6,
    x: 0.8,
    y: 1.9,
  },
  { ...gripBox, width: 1.2, height: 3, depth: 1.4, x: 3, y: 0.3, roll: -10 },
  {
    shape: "rod",
    material: "charcoal",
    width: 0.5,
    height: 1.9,
    x: -1.8,
    y: 1.9,
  },
]
