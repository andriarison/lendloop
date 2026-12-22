import { cn } from "cn"
import type { ComponentProps } from "react"

export function Pegboard({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "rounded-4xl bg-primary bg-[radial-gradient(circle,color-mix(in_oklch,var(--primary),black_35%)_2px,transparent_2.5px)] bg-size-[1.5rem_1.5rem]",
        className
      )}
      {...props}
    />
  )
}
