"use client"

import { useMutation } from "convex/react"

import { Button } from "@/components/ui/button"
import { api } from "@/convex/_generated/api"

import { ToolFormDialog } from "./tool-form-dialog"
import type { Tool } from "./tool-options"

export function EditToolButton({ tool }: { tool: Tool }) {
  const updateTool = useMutation(api.tools.update)

  return (
    <ToolFormDialog
      trigger={<Button variant="outline" aria-label={`Edit ${tool.name}`} />}
      triggerLabel="Edit"
      title="Edit tool"
      submitLabel="Save changes"
      successMessage="Changes saved"
      initialValues={tool}
      onSave={(values) => updateTool({ ...values, toolId: tool.id })}
    />
  )
}
