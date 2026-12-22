"use client"

import { useMutation } from "convex/react"
import { useState } from "react"

import { PendingButton } from "@/components/pending-button"
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import { FieldError } from "@/components/ui/field"
import { api } from "@/convex/_generated/api"
import { useAsyncAction } from "@/hooks/use-async-action"

import type { Tool } from "./tool-options"

export function RemoveToolButton({ tool }: { tool: Tool }) {
  const [isOpen, setIsOpen] = useState(false)
  const removeTool = useMutation(api.tools.remove)
  const { run, isPending, error } = useAsyncAction()

  async function handleRemove() {
    const isRemoved = await run(
      () => removeTool({ toolId: tool.id }),
      "Tool removed"
    )
    if (isRemoved) setIsOpen(false)
  }

  return (
    <AlertDialog open={isOpen} onOpenChange={setIsOpen}>
      <AlertDialogTrigger
        render={
          <Button variant="destructive" aria-label={`Remove ${tool.name}`} />
        }
      >
        Remove
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Remove {tool.name}?</AlertDialogTitle>
          <AlertDialogDescription>
            It leaves the board for everyone, and pending requests are declined.
            Current loans stay open until the tool is returned.
          </AlertDialogDescription>
        </AlertDialogHeader>
        {error && <FieldError>{error}</FieldError>}
        <AlertDialogFooter>
          <AlertDialogCancel>Keep tool</AlertDialogCancel>
          <PendingButton
            variant="destructive"
            isPending={isPending}
            onClick={handleRemove}
          >
            Remove tool
          </PendingButton>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
