"use client"

import { useState } from "react"

import { toast } from "@/components/ui/toast"
import { getErrorMessage } from "@/lib/errors"

export function useAsyncAction() {
  const [isPending, setIsPending] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function run(
    action: () => Promise<unknown>,
    successMessage: string
  ): Promise<boolean> {
    setIsPending(true)
    setError(null)
    try {
      await action()
      toast.add({ title: successMessage, type: "success" })
      return true
    } catch (reason) {
      setError(getErrorMessage(reason))
      return false
    } finally {
      setIsPending(false)
    }
  }

  return { run, isPending, error }
}
