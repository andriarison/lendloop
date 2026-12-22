import { cn } from "cn"

import { ToolModel } from "@/features/tool-models/tool-model"

import { SHELF_TURN } from "./constants"

// Shows who has the tool: it crosses the shelf when a loan is approved.
export function LoanShelf({ isLent }: { isLent: boolean }) {
  return (
    <div aria-hidden className="relative h-44 overflow-x-clip sm:h-52">
      <div className="absolute inset-x-0 bottom-0 px-1 sm:px-4">
        <div className="h-5 bg-primary-foreground/70 [clip-path:polygon(4%_0,96%_0,100%_100%,0_100%)]" />
        <div className="flex justify-between rounded-b-lg bg-primary-foreground px-4 py-1.5 text-sm font-medium text-neutral-900 sm:px-8">
          <span className={cn(!isLent && "opacity-60")}>With Theo</span>
          <span className={cn(isLent && "opacity-60")}>With Maya</span>
        </div>
      </div>
      <div
        className={cn(
          "absolute inset-0 transition-[translate] duration-900 ease-in-out motion-reduce:transition-none",
          isLent ? "-translate-x-1/4" : "translate-x-1/4"
        )}
      >
        <div className="absolute bottom-11 left-[calc(50%+1.1rem)] h-3 w-20 -translate-x-1/2 rounded-full bg-black/30 blur-sm" />
        <ToolModel
          tool="drill"
          accent="amber"
          turn={isLent ? SHELF_TURN.borrower : SHELF_TURN.lender}
          className="absolute bottom-6 left-1/2 size-38 -translate-x-1/2 sm:size-46"
        />
      </div>
    </div>
  )
}
