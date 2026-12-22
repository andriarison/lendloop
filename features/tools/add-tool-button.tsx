"use client"

import { PlusIcon } from "@phosphor-icons/react"
import { useMutation } from "convex/react"

import { Button } from "@/components/ui/button"
import { api } from "@/convex/_generated/api"

import { ToolFormDialog } from "./tool-form-dialog"

export function AddToolButton() {
  const createTool = useMutation(api.tools.create)

  return (
    <ToolFormDialog
      trigger={<Button />}
      triggerLabel={
        <>
          <PlusIcon aria-hidden data-icon="inline-start" />
          List a tool
        </>
      }
      title="List a tool"
      submitLabel="List tool"
      successMessage="Tool listed"
      onSave={createTool}
    />
  )
}
