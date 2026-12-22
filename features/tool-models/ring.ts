import {
  FULL_ARC_DEGREES,
  FULL_TURN,
  HALF,
  QUARTER_TURN,
  RADIANS_PER_DEGREE,
  ROUND_SIDES,
  TUBE_SIDES,
} from "./constants"
import { pushQuad, type Vertex } from "./mesh"
import type { ToolPart } from "./tool-parts"

// The arc is centered on the top of the ring, so half a ring makes an arch.
export function buildRing({ width, height, arc = FULL_ARC_DEGREES }: ToolPart) {
  const radius = width * HALF
  const tube = height * HALF
  const sweep = arc * RADIANS_PER_DEGREE
  const start = QUARTER_TURN - sweep * HALF
  const out: number[] = []

  const at = (step: number, side: number): Vertex => {
    const angle = start + (sweep * step) / ROUND_SIDES
    const around = (FULL_TURN * side) / TUBE_SIDES
    const normal = {
      x: Math.cos(angle) * Math.cos(around),
      y: Math.sin(angle) * Math.cos(around),
      z: Math.sin(around),
    }
    const position = {
      x: Math.cos(angle) * radius + normal.x * tube,
      y: Math.sin(angle) * radius + normal.y * tube,
      z: normal.z * tube,
    }
    return { position, normal }
  }

  for (let step = 0; step < ROUND_SIDES; step++) {
    for (let side = 0; side < TUBE_SIDES; side++) {
      pushQuad(
        out,
        at(step, side),
        at(step + 1, side),
        at(step + 1, side + 1),
        at(step, side + 1)
      )
    }
  }
  return out
}
