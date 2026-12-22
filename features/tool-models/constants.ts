export const HALF = 0.5
export const FULL_TURN = Math.PI * 2
export const QUARTER_TURN = Math.PI / 2
export const RADIANS_PER_DEGREE = Math.PI / 180

export const FLOATS_PER_VERTEX = 6
export const NORMAL_OFFSET = 3
export const BYTES_PER_FLOAT = 4

export const ROUND_SIDES = 40
export const MAX_FLAT_SIDES = 8
export const FULL_ARC_DEGREES = 360
export const TUBE_SIDES = 16
export const BEVEL_STEPS = 2
export const MAX_BEVEL = 0.22
export const BEVEL_RATIO = 0.3

export const PITCH_DEGREES = 18
export const MAX_PIXEL_RATIO = 2

export const MOTION = {
  entranceDegrees: 220,
  spinDegrees: 360,
  scrollDegrees: 70,
  easePerSecond: 5,
  settledDegrees: 0.05,
  maxFrameSeconds: 0.15,
} as const

export const MS_PER_SECOND = 1000
