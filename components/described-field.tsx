import type { ReactNode } from "react"

import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"

type DescribedFieldProps = {
  id: string
  label: string
  description: string
  children: ReactNode
}

export function getDescriptionId(fieldId: string): string {
  return `${fieldId}-description`
}

export function DescribedField({
  id,
  label,
  description,
  children,
}: DescribedFieldProps) {
  return (
    <Field>
      <div className="flex flex-col gap-1">
        <FieldLabel htmlFor={id}>{label}</FieldLabel>
        <FieldDescription id={getDescriptionId(id)}>
          {description}
        </FieldDescription>
      </div>
      {children}
    </Field>
  )
}
