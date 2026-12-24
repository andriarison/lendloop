"use client"

import { MagnifyingGlassIcon } from "@phosphor-icons/react"
import { useQuery } from "convex/react"
import { useState } from "react"

import { CardGridSkeleton } from "@/components/card-grid-skeleton"
import { EmptyState } from "@/components/empty-state"
import { PageHeader } from "@/components/page-header"
import { Button } from "@/components/ui/button"
import { api } from "@/convex/_generated/api"
import type { ToolCategory } from "@/convex/constants"
import { useCurrentUser } from "@/features/auth/use-current-user"
import { BorrowActions } from "@/features/loans/borrow-actions"
import { getToday } from "@/lib/dates"

import { AddToolButton } from "./add-tool-button"
import { CategoryFilter } from "./category-filter"
import { RemoveToolButton } from "./remove-tool-button"
import { ToolGrid } from "./tool-grid"
import { CATEGORY_LABELS } from "./tool-options"

export function ToolBrowser() {
  const [category, setCategory] = useState<ToolCategory | null>(null)
  const user = useCurrentUser()
  const tools = useQuery(api.tools.list, {
    today: getToday(),
    ...(category && { category }),
  })

  return (
    <>
      <PageHeader
        title="Browse tools"
        description="Pick a tool, choose your dates and wait for the lender’s answer."
        action={<AddToolButton />}
      />
      <CategoryFilter value={category} onChange={setCategory} />
      {!tools && <CardGridSkeleton />}
      {tools?.length === 0 && (
        <EmptyState
          icon={MagnifyingGlassIcon}
          title={
            category
              ? `No tools in ${CATEGORY_LABELS[category]}`
              : "No tools yet"
          }
          description={
            category
              ? "Try another category."
              : "Be the first neighbor to list one."
          }
          action={
            category && (
              <Button variant="outline" onClick={() => setCategory(null)}>
                Show all tools
              </Button>
            )
          }
        />
      )}
      {tools && tools.length > 0 && (
        <ToolGrid
          tools={tools}
          renderActions={(tool) => (
            <>
              {!tool.isMine && <BorrowActions tool={tool} />}
              {user?.role === "admin" && <RemoveToolButton tool={tool} />}
            </>
          )}
        />
      )}
    </>
  )
}
