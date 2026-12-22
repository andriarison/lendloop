import {
  BEVEL_RATIO,
  BEVEL_STEPS,
  FULL_TURN,
  HALF,
  MAX_BEVEL,
  MAX_FLAT_SIDES,
  QUARTER_TURN,
  ROUND_SIDES,
} from "./constants"
import type { ToolPart } from "./tool-parts"

type Vector = { x: number; y: number; z: number }
type Vertex = { position: Vector; normal: Vector }

function normalize({ x, y, z }: Vector): Vector {
  const length = Math.hypot(x, y, z) || 1
  return { x: x / length, y: y / length, z: z / length }
}

function pushQuad(out: number[], a: Vertex, b: Vertex, c: Vertex, d: Vertex) {
  for (const { position, normal } of [a, b, c, a, c, d]) {
    out.push(position.x, position.y, position.z)
    out.push(normal.x, normal.y, normal.z)
  }
}

function getBevel(...sizes: number[]) {
  return Math.min(MAX_BEVEL, Math.min(...sizes) * BEVEL_RATIO)
}

// Grid lines along one edge, packed into the rounded ends.
function getEdgeStops(half: number, bevel: number) {
  const steps = Array.from(
    { length: BEVEL_STEPS + 1 },
    (_, index) => (bevel * index) / BEVEL_STEPS
  )
  return [
    ...steps.map((step) => step - half),
    ...steps.map((step) => half - bevel + step),
  ]
}

function buildBox({ width, height, depth = width }: ToolPart) {
  const half = { x: width * HALF, y: height * HALF, z: depth * HALF }
  const bevel = getBevel(width, height, depth)
  const out: number[] = []

  function round(point: Vector): Vertex {
    const clamp = (value: number, limit: number) =>
      Math.max(bevel - limit, Math.min(limit - bevel, value))
    const core = {
      x: clamp(point.x, half.x),
      y: clamp(point.y, half.y),
      z: clamp(point.z, half.z),
    }
    const normal = normalize({
      x: point.x - core.x,
      y: point.y - core.y,
      z: point.z - core.z,
    })
    const position = {
      x: core.x + normal.x * bevel,
      y: core.y + normal.y * bevel,
      z: core.z + normal.z * bevel,
    }
    return { position, normal }
  }

  const axes = [
    ["x", "y", "z"],
    ["y", "z", "x"],
    ["z", "x", "y"],
  ] as const
  for (const [u, v, facing] of axes) {
    const uStops = getEdgeStops(half[u], bevel)
    const vStops = getEdgeStops(half[v], bevel)
    for (const side of [-1, 1]) {
      const at = (row: number, column: number) =>
        round({
          [u]: uStops[row],
          [v]: vStops[column],
          [facing]: half[facing] * side,
        } as Vector)
      for (let row = 0; row < uStops.length - 1; row++) {
        for (let column = 0; column < vStops.length - 1; column++) {
          pushQuad(
            out,
            at(row, column),
            at(row + 1, column),
            at(row + 1, column + 1),
            at(row, column + 1)
          )
        }
      }
    }
  }
  return out
}

function buildRod({
  width,
  height,
  endHeight = height,
  sides = ROUND_SIDES,
}: ToolPart) {
  const halfWidth = width * HALF
  const start = height * HALF
  const end = endHeight * HALF
  const bevel = getBevel(width, height, endHeight)
  const outline = [
    { x: -halfWidth, radius: 0 },
    { x: -halfWidth, radius: start - bevel },
    { x: bevel - halfWidth, radius: start },
    { x: halfWidth - bevel, radius: end },
    { x: halfWidth, radius: end - bevel },
    { x: halfWidth, radius: 0 },
  ]
  const isFlat = sides <= MAX_FLAT_SIDES
  const step = FULL_TURN / sides
  const out: number[] = []

  for (let ring = 0; ring < outline.length - 1; ring++) {
    const from = outline[ring]
    const to = outline[ring + 1]
    const slope = normalize({
      x: from.radius - to.radius,
      y: to.x - from.x,
      z: 0,
    })

    const at = (point: typeof from, angle: number, facing: number): Vertex => ({
      position: {
        x: point.x,
        y: Math.sin(angle) * point.radius,
        z: Math.cos(angle) * point.radius,
      },
      normal: {
        x: slope.x,
        y: Math.sin(facing) * slope.y,
        z: Math.cos(facing) * slope.y,
      },
    })

    for (let side = 0; side < sides; side++) {
      const angle = QUARTER_TURN + side * step
      const next = angle + step
      const middle = angle + step * HALF
      pushQuad(
        out,
        at(from, angle, isFlat ? middle : angle),
        at(to, angle, isFlat ? middle : angle),
        at(to, next, isFlat ? middle : next),
        at(from, next, isFlat ? middle : next)
      )
    }
  }
  return out
}

export function buildPart(part: ToolPart): Float32Array {
  return new Float32Array(
    part.shape === "box" ? buildBox(part) : buildRod(part)
  )
}
