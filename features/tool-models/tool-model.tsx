"use client"

import { cn } from "cn"
import { useEffect, useRef } from "react"

import type { Accent } from "./materials"
import { startToolMotion } from "./tool-motion"
import type { ToolName } from "./tool-parts"

type ToolModelProps = {
  tool: ToolName
  turn: number
  accent?: Accent
  followsScroll?: boolean
  className?: string
}

export function ToolModel({
  tool,
  turn,
  accent = "teal",
  followsScroll = false,
  className,
}: ToolModelProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const motionRef = useRef<ReturnType<typeof startToolMotion>>(null)
  const firstTurnRef = useRef(turn)

  useEffect(() => {
    const motion = startToolMotion(canvasRef.current!, {
      tool,
      accent,
      followsScroll,
      turn: firstTurnRef.current,
    })
    motionRef.current = motion
    return motion.stop
  }, [tool, accent, followsScroll])

  useEffect(() => motionRef.current?.turnTo(turn), [turn])

  return (
    <canvas ref={canvasRef} aria-hidden className={cn("block", className)} />
  )
}
