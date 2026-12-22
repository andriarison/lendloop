import type { ToolPart } from "./tool-parts"

const upright = { shape: "rod", roll: 90 } as const
// Turns the flat end of a rod toward the viewer.
const disc = { shape: "rod", yaw: 90 } as const
const gripBox = { shape: "box", material: "charcoal" } as const
const accentBox = { shape: "box", material: "accent" } as const

export const CLOCK: ToolPart[] = [
  { ...disc, material: "accent", width: 2.2, height: 7 },
  { ...disc, material: "cream", width: 0.3, height: 5.9, z: 1.1 },
  { shape: "ring", material: "metal", width: 6.2, height: 0.5, z: 1.15 },
  { ...gripBox, width: 0.32, height: 2.3, depth: 0.2, y: 0.95, z: 1.35 },
  {
    ...gripBox,
    width: 0.32,
    height: 1.7,
    depth: 0.2,
    x: 0.65,
    y: -0.35,
    z: 1.35,
    roll: 60,
  },
  { ...disc, material: "charcoal", width: 0.35, height: 0.6, z: 1.35 },
  {
    shape: "rod",
    material: "metal",
    roll: 125,
    width: 1.1,
    height: 2.8,
    endHeight: 1.3,
    x: -2.5,
    y: 3.7,
  },
  {
    shape: "rod",
    material: "metal",
    roll: 55,
    width: 1.1,
    height: 2.8,
    endHeight: 1.3,
    x: 2.5,
    y: 3.7,
  },
  {
    ...gripBox,
    width: 0.6,
    height: 1.6,
    depth: 0.6,
    x: -2.3,
    y: -3.4,
    roll: -30,
  },
  {
    ...gripBox,
    width: 0.6,
    height: 1.6,
    depth: 0.6,
    x: 2.3,
    y: -3.4,
    roll: 30,
  },
  { shape: "ring", material: "metal", width: 1.6, height: 0.4, arc: 200, y: 4 },
]

export const BELL: ToolPart[] = [
  { ...upright, material: "metal", width: 1, height: 1.4, y: -3.6 },
  { ...upright, material: "accent", width: 0.6, height: 7, y: -2.8 },
  {
    ...upright,
    material: "accent",
    width: 1.4,
    height: 6.4,
    endHeight: 4.9,
    y: -1.9,
  },
  {
    ...upright,
    material: "accent",
    width: 3,
    height: 5,
    endHeight: 4.2,
    y: 0.2,
  },
  {
    ...upright,
    material: "accent",
    width: 1.1,
    height: 4.3,
    endHeight: 2.4,
    y: 2.1,
  },
  { shape: "ring", material: "metal", width: 1.5, height: 0.5, y: 3.4 },
]

export const ENVELOPE: ToolPart[] = [
  { shape: "box", material: "cream", width: 8, height: 5.4, depth: 0.9 },
  {
    ...gripBox,
    width: 4.9,
    height: 0.16,
    depth: 0.12,
    x: -2,
    y: 1.1,
    z: 0.45,
    roll: -32,
  },
  {
    ...gripBox,
    width: 4.9,
    height: 0.16,
    depth: 0.12,
    x: 2,
    y: 1.1,
    z: 0.45,
    roll: 32,
  },
  { ...disc, material: "accent", width: 0.4, height: 1.9, z: 0.5 },
]

export const PADLOCK: ToolPart[] = [
  { ...accentBox, width: 6, height: 4.8, depth: 2.6, y: -1.6 },
  {
    shape: "ring",
    material: "metal",
    width: 3.6,
    height: 0.95,
    arc: 180,
    y: 2.2,
  },
  { ...upright, material: "metal", width: 2.4, height: 0.95, x: -1.8, y: 1.2 },
  { ...upright, material: "metal", width: 2.4, height: 0.95, x: 1.8, y: 1.2 },
  { ...disc, material: "charcoal", width: 0.3, height: 1.4, y: -1.1, z: 1.25 },
  { ...gripBox, width: 0.55, height: 1.7, depth: 0.3, y: -2, z: 1.25 },
]

const PANE = {
  shape: "box",
  material: "teal",
  width: 1.2,
  height: 1.2,
} as const

export const HOUSE: ToolPart[] = [
  { shape: "box", material: "cream", width: 6, height: 4.2, depth: 5, y: -2.2 },
  {
    shape: "rod",
    material: "accent",
    sides: 3,
    width: 7,
    height: 7,
    y: 1.5,
  },
  { ...gripBox, width: 1.4, height: 2.5, depth: 0.3, y: -3, z: 2.45 },
  { ...PANE, depth: 0.3, x: -1.9, y: -2, z: 2.45 },
  { ...PANE, depth: 0.3, x: 1.9, y: -2, z: 2.45 },
  {
    shape: "box",
    material: "clay",
    width: 0.9,
    height: 2.4,
    depth: 0.9,
    x: 1.9,
    y: 3,
    z: 1.1,
  },
]

export const KEY: ToolPart[] = [
  { shape: "ring", material: "accent", width: 3.2, height: 1, y: 2.9 },
  { ...upright, material: "accent", width: 6, height: 0.85, y: -1.5 },
  { ...accentBox, width: 1.5, height: 0.6, depth: 0.6, x: 0.9, y: -3.9 },
  { ...accentBox, width: 1.1, height: 0.6, depth: 0.6, x: 0.7, y: -2.8 },
  { ...upright, material: "charcoal", width: 0.5, height: 1.3, y: 0.9 },
]
