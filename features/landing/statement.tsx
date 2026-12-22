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

type Keyword = { icon: Icon; label: string; punctuation?: string }
type Word = string | Keyword

const LINES: Word[][] = [
  "You need a drill for one afternoon.".split(" "),
  [
    { icon: HandArrowDownIcon, label: "Borrow" },
    ..."one from a neighbor.".split(" "),
  ],
  [
    { icon: HandArrowUpIcon, label: "Lend" },
    ..."yours when it is free.".split(" "),
  ],
  [
    ..."LendLoop keeps the".split(" "),
    { icon: CalendarCheckIcon, label: "dates", punctuation: "," },
    "the",
    { icon: ChatCircleTextIcon, label: "answer" },
    "and",
    "the",
    { icon: KeyReturnIcon, label: "return", punctuation: "." },
  ],
]

function KeywordPill({ icon: KeywordIcon, label, punctuation }: Keyword) {
  return (
    <>
      <span
        className={cn(
          styles.keyword,
          "inline-flex items-center gap-[0.25em] rounded-full px-[0.4em] align-baseline [--tint:color-mix(in_oklch,var(--primary)_14%,transparent)] dark:[--tint:color-mix(in_oklch,var(--primary)_55%,transparent)]"
        )}
      >
        <KeywordIcon aria-hidden className="size-[0.8em]" />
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
            "mx-auto max-w-5xl text-center text-[2rem] leading-[1.4] font-semibold tracking-tight text-balance sm:text-6xl sm:leading-[1.4]"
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
