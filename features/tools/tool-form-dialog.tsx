"use client"

import { type ReactElement, type ReactNode, useState } from "react"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { useAsyncAction } from "@/hooks/use-async-action"

import { ToolForm, type ToolFormValues } from "./tool-form"

type ToolFormDialogProps = {
  trigger: ReactElement
  triggerLabel: ReactNode
  title: string
  submitLabel: string
  successMessage: string
  initialValues?: ToolFormValues
  onSave: (values: ToolFormValues) => Promise<unknown>
}

export function ToolFormDialog({
  trigger,
  triggerLabel,
  title,
  submitLabel,
  successMessage,
  initialValues,
  onSave,
}: ToolFormDialogProps) {
  const [isOpen, setIsOpen] = useState(false)
  const { run, isPending, error } = useAsyncAction()

  async function handleSubmit(values: ToolFormValues) {
    const isSaved = await run(() => onSave(values), successMessage)
    if (isSaved) setIsOpen(false)
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger render={trigger}>{triggerLabel}</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>
            Signed-in neighbors see these details. Visitors only see the name
            and category.
          </DialogDescription>
        </DialogHeader>
        <ToolForm
          initialValues={initialValues}
          submitLabel={submitLabel}
          isPending={isPending}
          error={error}
          onSubmit={handleSubmit}
        />
      </DialogContent>
    </Dialog>
  )
}
