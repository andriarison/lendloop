import type { ReactNode } from "react"

type LandingSectionProps = {
  id: string
  title: string
  description: string
  children: ReactNode
}

export function LandingSection({
  id,
  title,
  description,
  children,
}: LandingSectionProps) {
  return (
    <section aria-labelledby={id} className="flex flex-col gap-10">
      <div className="flex max-w-2xl flex-col gap-3">
        <h2
          id={id}
          className="scroll-mt-8 text-3xl font-semibold tracking-tight text-balance"
        >
          {title}
        </h2>
        <p className="text-lg text-pretty text-muted-foreground">
          {description}
        </p>
      </div>
      {children}
    </section>
  )
}
