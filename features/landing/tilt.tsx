"use client"

import { cn } from "cn"
import type { ComponentProps, PointerEvent } from "react"

import { HALF } from "./constants"
import styles from "./landing.module.css"

function setTilt(element: HTMLElement, x: number, y: number) {
  element.style.setProperty("--pointer-x", String(x))
  element.style.setProperty("--pointer-y", String(y))
}

function followPointer(event: PointerEvent<HTMLDivElement>) {
  if (event.pointerType !== "mouse") return
  const { left, top, width, height } =
    event.currentTarget.getBoundingClientRect()
  setTilt(
    event.currentTarget,
    (event.clientX - left) / width - HALF,
    (event.clientY - top) / height - HALF
  )
}

type TiltProps = ComponentProps<"div"> & { isAngled?: boolean }

export function Tilt({ isAngled, className, children, ...props }: TiltProps) {
  return (
    <div
      className={cn(styles.stage, className)}
      onPointerMove={followPointer}
      onPointerLeave={({ currentTarget }) => setTilt(currentTarget, 0, 0)}
      {...props}
    >
      <div className={cn(styles.tilt, isAngled && styles.angled)}>
        {children}
      </div>
    </div>
  )
}
