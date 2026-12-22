import { cn } from "@/lib/utils"
import type { ComponentProps } from "react"

const CONTROL_STYLES =
  "[&_:is(input,select,textarea)]:rounded-lg [&_:is(input,select,textarea)]:bg-background [&_:is(input,select,textarea)]:shadow-xs [&_:is(input,select,textarea):not(:focus-visible)]:border-border [&_:is(input,select)]:h-9"

export function DialogBody({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="dialog-body"
      className={cn(
        "min-h-0 divide-y overflow-y-auto rounded-[20px] border bg-card text-card-foreground shadow-xs *:p-5",
        CONTROL_STYLES,
        className
      )}
      {...props}
    />
  )
}
