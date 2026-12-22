"use client"

import type { ReactNode } from "react"

import { trackScroll } from "@/lib/scroll-progress"

import styles from "./scroll.module.css"

type LandingSectionProps = { labelledBy?: string; children: ReactNode }

const CORNERS = ["left-0 -translate-x-1/2", "right-0 translate-x-1/2"]

export function LandingSection({ labelledBy, children }: LandingSectionProps) {
  return (
    <section
      ref={trackScroll}
      aria-labelledby={labelledBy}
      className="relative border-t py-20 sm:py-32"
    >
      {CORNERS.map((position) => (
        <span
          key={position}
          aria-hidden
          className={`absolute top-0 hidden size-3 -translate-y-1/2 bg-[linear-gradient(var(--muted-foreground),var(--muted-foreground)),linear-gradient(var(--muted-foreground),var(--muted-foreground))] bg-size-[1px_100%,100%_1px] bg-center bg-no-repeat xl:block ${position}`}
        />
      ))}
      <div
        className={`${styles.reveal} mx-auto flex max-w-5xl flex-col gap-12 px-4 sm:gap-20`}
      >
        {children}
      </div>
    </section>
  )
}
