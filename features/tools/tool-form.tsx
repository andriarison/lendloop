"use client"

import type { FormEvent } from "react"

import { PendingButton } from "@/components/pending-button"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import { Textarea } from "@/components/ui/textarea"
import {
  TOOL_CATEGORIES,
  TOOL_CONDITIONS,
  TOOL_DESCRIPTION_MAX_LENGTH,
  TOOL_NAME_MAX_LENGTH,
} from "@/convex/constants"

import {
  CATEGORY_LABELS,
  CONDITION_LABELS,
  type Tool,
  type ToolCategory,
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
    <form onSubmit={handleSubmit}>
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="name">Name</FieldLabel>
          <Input
            id="name"
            name="name"
            required
            maxLength={TOOL_NAME_MAX_LENGTH}
            placeholder="Cordless drill"
            defaultValue={initialValues?.name}
          />
        </Field>
        <Field>
          <FieldLabel htmlFor="category">Category</FieldLabel>
          <NativeSelect
            id="category"
            name="category"
            className="w-full"
            defaultValue={initialValues?.category}
          >
            {TOOL_CATEGORIES.map((category) => (
              <NativeSelectOption key={category} value={category}>
                {CATEGORY_LABELS[category]}
              </NativeSelectOption>
            ))}
          </NativeSelect>
        </Field>
        <Field>
          <FieldLabel htmlFor="condition">Condition</FieldLabel>
          <NativeSelect
            id="condition"
            name="condition"
            className="w-full"
            defaultValue={initialValues?.condition}
          >
            {TOOL_CONDITIONS.map((condition) => (
              <NativeSelectOption key={condition} value={condition}>
                {CONDITION_LABELS[condition]}
              </NativeSelectOption>
            ))}
          </NativeSelect>
        </Field>
        <Field>
          <FieldLabel htmlFor="description">Description</FieldLabel>
          <Textarea
            id="description"
            name="description"
            maxLength={TOOL_DESCRIPTION_MAX_LENGTH}
            placeholder="18 V, two batteries and a charger."
            defaultValue={initialValues?.description}
          />
          <FieldDescription>
            Leave out your address and phone number.
          </FieldDescription>
        </Field>
        {error && <FieldError>{error}</FieldError>}
        <PendingButton type="submit" isPending={isPending}>
          {submitLabel}
        </PendingButton>
      </FieldGroup>
    </form>
  )
}
