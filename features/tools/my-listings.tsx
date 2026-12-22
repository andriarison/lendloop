"use client"

import { ToolboxIcon } from "@phosphor-icons/react"
import { useQuery } from "convex/react"

import { CardGridSkeleton } from "@/components/card-grid-skeleton"
import { EmptyState } from "@/components/empty-state"
import { PageHeader } from "@/components/page-header"
import { api } from "@/convex/_generated/api"
import { getToday } from "@/lib/dates"

import { AddToolButton } from "./add-tool-button"
import { EditToolButton } from "./edit-tool-button"
import { RemoveToolButton } from "./remove-tool-button"
import { ToolGrid } from "./tool-grid"

export function MyListings() {
  const tools = useQuery(api.tools.listMine, { today: getToday() })

  return (
    <>
      <PageHeader
        title="My listings"
        description="The tools you lend to your neighbors."
        action={<AddToolButton />}
      />
      {!tools && <CardGridSkeleton />}
      {tools?.length === 0 && (
        <EmptyState
          icon={ToolboxIcon}
          title="No listings yet"
          description="List a tool you rarely use. You approve every request."
        />
      )}
      {tools && tools.length > 0 && (
        <ToolGrid
          tools={tools}
          renderActions={(tool) => (
            <>
              <EditToolButton tool={tool} />
              <RemoveToolButton tool={tool} />
            </>
          )}
        />
      )}
    </>
  )
}
