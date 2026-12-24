"use client"

import { useMutation } from "convex/react"
import { type ComponentProps, type FormEvent, useState } from "react"

import { DescribedField, getDescriptionId } from "@/components/described-field"
import { DialogForm } from "@/components/dialog-form"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { api } from "@/convex/_generated/api"
import type { Id } from "@/convex/_generated/dataModel"
import { useAsyncAction } from "@/hooks/use-async-action"
import { getToday } from "@/lib/dates"

export type RequestedTool = {
  id: Id<"tools">
  name: string
  ownerName: string
}

type RequestLoanButtonProps = {
  variant?: ComponentProps<typeof Button>["variant"]
  children: string
  tool: RequestedTool
}

export function RequestLoanButton({
  tool,
  variant,
  children,
}: RequestLoanButtonProps) {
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
        render={
          <Button variant={variant} aria-label={`${children}: ${tool.name}`} />
        }
      >
        {children}
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Borrow {tool.name}</DialogTitle>
          <DialogDescription>
            {tool.ownerName} approves or declines your request.
          </DialogDescription>
        </DialogHeader>
        <DialogForm
          submitLabel="Send request"
          isPending={isPending}
          error={error}
          onSubmit={handleSubmit}
        >
          <DescribedField
            id="startDate"
            label="First day"
            description="The day you pick up the tool."
          >
            <Input
              id="startDate"
              type="date"
              required
              min={getToday()}
              value={startDate}
              onChange={(event) => setStartDate(event.target.value)}
              aria-describedby={getDescriptionId("startDate")}
            />
          </DescribedField>
          <DescribedField
            id="endDate"
            label="Last day"
            description="The day you bring it back."
          >
            <Input
              id="endDate"
              name="endDate"
              type="date"
              required
              min={startDate || getToday()}
              aria-describedby={getDescriptionId("endDate")}
            />
          </DescribedField>
        </DialogForm>
      </DialogContent>
    </Dialog>
  )
}
