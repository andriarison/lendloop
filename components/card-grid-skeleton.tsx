"use client"

import { WifiSlashIcon } from "@phosphor-icons/react"

import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { useHasElapsed } from "@/hooks/use-has-elapsed"

import { SLOW_LOADING_DELAY_MS } from "./constants"
import { EmptyState } from "./empty-state"

const PLACEHOLDERS = ["first", "second", "third"]

export function CardGridSkeleton() {
  const isSlow = useHasElapsed(SLOW_LOADING_DELAY_MS)

  return (
    <div role="status">
      {isSlow ? (
        <EmptyState
          icon={WifiSlashIcon}
          title="Still loading"
          description="Check your connection, then reload the page."
          action={
            <Button onClick={() => window.location.reload()}>
              Reload page
            </Button>
          }
        />
      ) : (
        <>
          <span className="sr-only">Loading</span>
          <div aria-hidden className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PLACEHOLDERS.map((placeholder) => (
              <Skeleton key={placeholder} className="h-64 rounded-3xl" />
            ))}
          </div>
        </>
      )}
    </div>
  )
}
