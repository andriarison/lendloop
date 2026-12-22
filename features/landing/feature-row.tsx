import type { ReactNode } from "react"

type FeatureRowProps = {
  id: string
  title: string
  points: { title: string; text: string }[]
  visual: ReactNode
}

export function FeatureRow({ id, title, points, visual }: FeatureRowProps) {
  return (
    <section
      aria-labelledby={id}
      className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16 lg:even:[&>figure]:order-first"
    >
      <div className="flex flex-col gap-8">
        <h2
          id={id}
          className="text-3xl font-semibold tracking-tight text-balance"
        >
          {title}
        </h2>
        <dl className="flex flex-col divide-y">
          {points.map((point) => (
            <div
              key={point.title}
              className="flex flex-col gap-1 py-4 first:pt-0 last:pb-0"
            >
              <dt className="font-medium">{point.title}</dt>
              <dd className="text-pretty text-muted-foreground">
                {point.text}
              </dd>
            </div>
          ))}
        </dl>
      </div>
      {visual}
    </section>
  )
}
