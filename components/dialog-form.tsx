import type { FormEvent, ReactNode } from "react"

import { DialogBody } from "@/components/dialog-body"
import { PendingButton } from "@/components/pending-button"
import { DialogFooter } from "@/components/ui/dialog"
import { FieldError } from "@/components/ui/field"

type DialogFormProps = {
  submitLabel: string
  isPending: boolean
  error: string | null
  onSubmit: (event: FormEvent<HTMLFormElement>) => void
  children: ReactNode
}

export function DialogForm({
  submitLabel,
  isPending,
  error,
  onSubmit,
  children,
}: DialogFormProps) {
  return (
    <form onSubmit={onSubmit} className="contents">
      <DialogBody>
        {children}
        <div className="flex flex-col gap-3">
          {error && <FieldError>{error}</FieldError>}
          <DialogFooter>
            <PendingButton type="submit" isPending={isPending}>
              {submitLabel}
            </PendingButton>
          </DialogFooter>
        </div>
      </DialogBody>
    </form>
  )
}
