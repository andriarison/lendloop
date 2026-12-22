export type Vector = { x: number; y: number; z: number }
export type Vertex = { position: Vector; normal: Vector }

export function normalize({ x, y, z }: Vector): Vector {
  const length = Math.hypot(x, y, z) || 1
  return { x: x / length, y: y / length, z: z / length }
}

export function pushQuad(
  out: number[],
  a: Vertex,
  b: Vertex,
  c: Vertex,
  d: Vertex
) {
  for (const { position, normal } of [a, b, c, a, c, d]) {
    out.push(position.x, position.y, position.z)
    out.push(normal.x, normal.y, normal.z)
  }
}
