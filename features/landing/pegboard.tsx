import type { ReactNode } from "react"

type PegboardProps = { caption: string; children: ReactNode }

export function Pegboard({ caption, children }: PegboardProps) {
  return (
    <figure className="flex flex-col gap-3">
      <div
        inert
        aria-hidden
        className="flex flex-col gap-4 rounded-4xl bg-primary bg-[radial-gradient(circle,color-mix(in_oklch,var(--primary),black_35%)_2px,transparent_2.5px)] bg-size-[1.5rem_1.5rem] px-5 py-8 sm:px-10 sm:py-12"
      >
        {children}
      </div>
      <figcaption className="text-sm text-pretty text-muted-foreground">
        {caption}
      </figcaption>
    </figure>
  )
}
