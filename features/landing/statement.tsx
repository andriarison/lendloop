"use client"

import {
  CalendarCheckIcon,
  ChatCircleTextIcon,
  HandArrowDownIcon,
  HandArrowUpIcon,
  type Icon,
  KeyReturnIcon,
} from "@phosphor-icons/react"
import { cn } from "cn"
import { type CSSProperties, Fragment } from "react"

import { trackPinnedScroll } from "@/lib/scroll-progress"

import styles from "./statement.module.css"

const COLORS = {
  teal: "[--ink:var(--color-teal-700)] [--tint:var(--color-teal-100)] dark:[--ink:var(--color-teal-300)] dark:[--tint:var(--color-teal-900)]",
  amber:
    "[--ink:var(--color-amber-700)] [--tint:var(--color-amber-200)] dark:[--ink:var(--color-amber-300)] dark:[--tint:var(--color-amber-900)]",
  sky: "[--ink:var(--color-sky-700)] [--tint:var(--color-sky-200)] dark:[--ink:var(--color-sky-300)] dark:[--tint:var(--color-sky-900)]",
  rose: "[--ink:var(--color-rose-700)] [--tint:var(--color-rose-200)] dark:[--ink:var(--color-rose-300)] dark:[--tint:var(--color-rose-900)]",
  lime: "[--ink:var(--color-lime-700)] [--tint:var(--color-lime-200)] dark:[--ink:var(--color-lime-300)] dark:[--tint:var(--color-lime-900)]",
}

type Keyword = {
  icon: Icon
  label: string
  color: keyof typeof COLORS
  punctuation?: string
}
type Word = string | Keyword

const LINES: Word[][] = [
  "You need a drill for one afternoon.".split(" "),
  [
    { icon: HandArrowDownIcon, label: "Borrow", color: "teal" },
    ..."one from a neighbor.".split(" "),
  ],
  [
    { icon: HandArrowUpIcon, label: "Lend", color: "amber" },
    ..."yours when it is free.".split(" "),
  ],
  [
    ..."LendLoop keeps the".split(" "),
    { icon: CalendarCheckIcon, label: "dates", color: "sky", punctuation: "," },
    "the",
    { icon: ChatCircleTextIcon, label: "answer", color: "rose" },
    "and",
    "the",
    { icon: KeyReturnIcon, label: "return", color: "lime", punctuation: "." },
  ],
]

function KeywordPill({
  icon: KeywordIcon,
  label,
  color,
  punctuation,
}: Keyword) {
  return (
    <>
      <span
        className={cn(
          styles.keyword,
          COLORS[color],
          "inline-flex items-center gap-[0.2em] rounded-full px-[0.36em] pt-[0.05em] pb-[0.1em] align-baseline leading-none"
        )}
      >
        <KeywordIcon aria-hidden className="size-[0.8em] text-(--ink)" />
        {label}
      </span>
      {punctuation}
    </>
  )
}

export function Statement() {
  return (
    <div ref={trackPinnedScroll} className={cn(styles.scene, "border-t")}>
      <div className={cn(styles.stage, "px-4 motion-reduce:py-32")}>
        <div
          className={cn(
            styles.lines,
            "mx-auto max-w-5xl text-center text-[2rem] leading-[1.25] font-semibold tracking-tight text-balance sm:text-6xl sm:leading-[1.25]"
          )}
        >
          {LINES.map((words, line) => (
            <p
              key={line}
              style={{ "--line": line } as CSSProperties}
              className={styles.line}
            >
              {words.map((word, index) => (
                <Fragment key={index}>
                  <span
                    style={{ "--word": index / words.length } as CSSProperties}
                    className={cn(
                      styles.word,
                      "inline-block whitespace-nowrap"
                    )}
                  >
                    {typeof word === "string" ? (
                      word
                    ) : (
                      <KeywordPill {...word} />
                    )}
                  </span>{" "}
                </Fragment>
              ))}
            </p>
          ))}
        </div>
      </div>
    </div>
  )
}
