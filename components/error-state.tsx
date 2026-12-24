"use client"

import { WarningCircleIcon } from "@phosphor-icons/react"
import { catchError, type ErrorInfo } from "next/error"

import { Button } from "@/components/ui/button"

import { EmptyState } from "./empty-state"

type ErrorStateProps = { title: string; onRetry: () => void }

export function ErrorState({ title, onRetry }: ErrorStateProps) {
  return (
    <div role="alert">
      <EmptyState
        icon={WarningCircleIcon}
        title={title}
        description="Check your connection, then try again."
        action={<Button onClick={onRetry}>Try again</Button>}
      />
    </div>
  )
}

export const ErrorBoundary = catchError(
  ({ title }: { title: string }, { retry }: ErrorInfo) => (
    <ErrorState title={title} onRetry={retry} />
  )
)
