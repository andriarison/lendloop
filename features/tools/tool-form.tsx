"use client"

import type { FormEvent } from "react"

import { DescribedField, getDescriptionId } from "@/components/described-field"
import { DialogForm } from "@/components/dialog-form"
import { Input } from "@/components/ui/input"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import { Textarea } from "@/components/ui/textarea"
import {
  TOOL_CATEGORIES,
  TOOL_CONDITIONS,
  TOOL_DESCRIPTION_MAX_LENGTH,
  TOOL_NAME_MAX_LENGTH,
  type ToolCategory,
} from "@/convex/constants"

import {
  CATEGORY_LABELS,
  CONDITION_LABELS,
  type Tool,
  type ToolCondition,
} from "./tool-options"

export type ToolFormValues = Pick<
  Tool,
  "name" | "category" | "condition" | "description"
>

type ToolFormProps = {
  initialValues?: ToolFormValues
  submitLabel: string
  isPending: boolean
  error: string | null
  onSubmit: (values: ToolFormValues) => void
}

function readValues(form: HTMLFormElement): ToolFormValues {
  const data = new FormData(form)
  return {
    name: String(data.get("name")),
    category: data.get("category") as ToolCategory,
    condition: data.get("condition") as ToolCondition,
    description: String(data.get("description")),
  }
}

export function ToolForm({
  initialValues,
  submitLabel,
  isPending,
  error,
  onSubmit,
}: ToolFormProps) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    onSubmit(readValues(event.currentTarget))
  }

  return (
    <DialogForm
      submitLabel={submitLabel}
      isPending={isPending}
      error={error}
      onSubmit={handleSubmit}
    >
      <DescribedField
        id="name"
        label="Name"
        description="Shown to everyone, including visitors."
      >
        <Input
          id="name"
          name="name"
          required
          maxLength={TOOL_NAME_MAX_LENGTH}
          placeholder="Cordless drill"
          defaultValue={initialValues?.name}
          aria-describedby={getDescriptionId("name")}
        />
      </DescribedField>
      <DescribedField
        id="category"
        label="Category"
        description="Helps neighbors find the tool with the filter."
      >
        <NativeSelect
          id="category"
          name="category"
          className="w-full"
          defaultValue={initialValues?.category}
          aria-describedby={getDescriptionId("category")}
        >
          {TOOL_CATEGORIES.map((category) => (
            <NativeSelectOption key={category} value={category}>
              {CATEGORY_LABELS[category]}
            </NativeSelectOption>
          ))}
        </NativeSelect>
      </DescribedField>
      <DescribedField
        id="condition"
        label="Condition"
        description="Tells the borrower what to expect."
      >
        <NativeSelect
          id="condition"
          name="condition"
          className="w-full"
          defaultValue={initialValues?.condition}
          aria-describedby={getDescriptionId("condition")}
        >
          {TOOL_CONDITIONS.map((condition) => (
            <NativeSelectOption key={condition} value={condition}>
              {CONDITION_LABELS[condition]}
            </NativeSelectOption>
          ))}
        </NativeSelect>
      </DescribedField>
      <DescribedField
        id="description"
        label="Description"
        description="Optional. Leave out your address and phone number."
      >
        <Textarea
          id="description"
          name="description"
          maxLength={TOOL_DESCRIPTION_MAX_LENGTH}
          placeholder="18 V, two batteries and a charger."
          defaultValue={initialValues?.description}
          aria-describedby={getDescriptionId("description")}
        />
      </DescribedField>
    </DialogForm>
  )
}
