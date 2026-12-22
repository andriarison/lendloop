"use client"

import { ToolboxIcon } from "@phosphor-icons/react"
import { useQuery } from "convex/react"

import { CardGridSkeleton } from "@/components/card-grid-skeleton"
import { EmptyState } from "@/components/empty-state"
import { api } from "@/convex/_generated/api"
import { getToday } from "@/lib/dates"

import { PublicToolCard } from "./public-tool-card"

export function PublicToolList() {
  const tools = useQuery(api.tools.listPublic, { today: getToday() })

  return (
    <section aria-labelledby="available-tools" className="flex flex-col gap-4">
      <h2 id="available-tools" className="text-xl font-semibold">
        Available now
      </h2>
      {!tools && <CardGridSkeleton />}
      {tools?.length === 0 && (
        <EmptyState
          icon={ToolboxIcon}
          title="No tools available today"
          description="Sign in to list the first one, or check back tomorrow."
        />
      )}
      {tools && tools.length > 0 && (
        <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {tools.map((tool, index) => (
            <PublicToolCard key={index} {...tool} />
          ))}
        </ul>
      )}
    </section>
  )
}
