"use client"

import {
  CalendarCheckIcon,
  ChatCircleTextIcon,
  HandArrowDownIcon,
  HandArrowUpIcon,
  type Icon,
  KeyReturnIcon,
} from "@phosphor-icons/react"
import type { ReactNode } from "react"

import styles from "./landing.module.css"

function Keyword({
  icon: KeywordIcon,
  children,
}: {
  icon: Icon
  children: ReactNode
}) {
  return (
    <span className="inline-flex items-center gap-[0.25em] rounded-full bg-primary/12 px-[0.4em] align-baseline whitespace-nowrap dark:bg-primary/50">
      <KeywordIcon aria-hidden className="size-[0.8em]" />
      {children}
    </span>
  )
}

export function Statement() {
  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-8 px-4 py-24 text-center text-3xl leading-snug font-semibold tracking-tight text-balance sm:gap-12 sm:py-40 sm:text-5xl sm:leading-tight">
      <p className={styles.unfold}>You need a drill for one afternoon.</p>
      <p className={styles.unfold}>
        <Keyword icon={HandArrowDownIcon}>Borrow</Keyword> one from a neighbor.
      </p>
      <p className={styles.unfold}>
        <Keyword icon={HandArrowUpIcon}>Lend</Keyword> yours when it is free.
      </p>
      <p className={styles.unfold}>
        LendLoop keeps the <Keyword icon={CalendarCheckIcon}>dates</Keyword>,
        the <Keyword icon={ChatCircleTextIcon}>answer</Keyword> and the{" "}
        <Keyword icon={KeyReturnIcon}>return</Keyword>.
      </p>
    </div>
  )
}
