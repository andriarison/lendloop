"use client"

import { cn } from "cn"
import type { ReactNode } from "react"

import { trackScroll } from "@/lib/scroll-progress"

import styles from "./landing.module.css"
import { Tilt } from "./tilt"

type BentoCardProps = {
  title: string
  text: string
  className?: string
  isLayered?: boolean
  children: ReactNode
}

export function BentoCard({
  title,
  text,
  className,
  isLayered,
  children,
}: BentoCardProps) {
  return (
    <li
      ref={trackScroll}
      className={cn(
        "flex flex-col justify-between gap-10 overflow-clip rounded-4xl bg-muted p-6 sm:p-8 dark:bg-card",
        className
      )}
    >
      <div className="max-w-lg text-lg text-pretty">
        <h3 className="inline font-medium">{title}</h3>{" "}
        <p className="inline text-foreground/70">{text}</p>
      </div>
      <div inert aria-hidden>
        {isLayered ? (
          <Tilt isAngled>
            <div className={styles.stack}>{children}</div>
          </Tilt>
        ) : (
          children
        )}
      </div>
    </li>
  )
}
