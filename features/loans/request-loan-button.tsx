"use client"

import { useMutation } from "convex/react"
import { type FormEvent, useState } from "react"

import { PendingButton } from "@/components/pending-button"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { api } from "@/convex/_generated/api"
import type { Id } from "@/convex/_generated/dataModel"
import { useAsyncAction } from "@/hooks/use-async-action"
import { getToday } from "@/lib/dates"

type RequestLoanButtonProps = {
  tool: { id: Id<"tools">; name: string; ownerName: string }
}

export function RequestLoanButton({ tool }: RequestLoanButtonProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [startDate, setStartDate] = useState("")
  const requestLoan = useMutation(api.loans.request)
  const { run, isPending, error } = useAsyncAction()

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const endDate = String(new FormData(event.currentTarget).get("endDate"))
    const isSent = await run(
      () => requestLoan({ toolId: tool.id, startDate, endDate }),
      "Request sent"
    )
    if (isSent) setIsOpen(false)
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger
        render={<Button aria-label={`Request to borrow ${tool.name}`} />}
      >
        Request to borrow
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Borrow {tool.name}</DialogTitle>
          <DialogDescription>
            {tool.ownerName} approves or declines your request.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="startDate">First day</FieldLabel>
              <Input
                id="startDate"
                type="date"
                required
                min={getToday()}
                value={startDate}
                onChange={(event) => setStartDate(event.target.value)}
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="endDate">Last day</FieldLabel>
              <Input
                id="endDate"
                name="endDate"
                type="date"
                required
                min={startDate || getToday()}
              />
            </Field>
            {error && <FieldError>{error}</FieldError>}
            <PendingButton type="submit" isPending={isPending}>
              Send request
            </PendingButton>
          </FieldGroup>
        </form>
      </DialogContent>
    </Dialog>
  )
}
