"use client"

import { useEffect } from "react"

import { ErrorState } from "@/components/error-state"

type ErrorPageProps = { error: unknown; retry: () => void }

export default function ErrorPage({ error, retry }: ErrorPageProps) {
  useEffect(() => console.error(error), [error])

  return (
    <main className="mx-auto max-w-5xl px-4 py-12">
      <ErrorState title="Unable to load this page" onRetry={retry} />
    </main>
  )
}
