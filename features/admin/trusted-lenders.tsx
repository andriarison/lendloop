"use client"

import { useMutation, useQuery } from "convex/react"

import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Skeleton } from "@/components/ui/skeleton"
import { Switch } from "@/components/ui/switch"
import { api } from "@/convex/_generated/api"
import { useAsyncAction } from "@/hooks/use-async-action"

export function TrustedLenders() {
  const lenders = useQuery(api.users.listLenders)
  const setTrustedLender = useMutation(api.users.setTrustedLender)
  const { run, isPending, error } = useAsyncAction()

  return (
    <section aria-labelledby="trusted-lenders" className="flex flex-col gap-4">
      <h2 id="trusted-lenders" className="text-lg font-semibold">
        Trusted Lenders
      </h2>
      {!lenders && <Skeleton className="h-20" />}
      {lenders?.length === 0 && (
        <p className="text-muted-foreground">
          Lenders appear here after they list a tool.
        </p>
      )}
      <FieldGroup className="max-w-sm gap-3">
        {lenders?.map(({ id, name, isTrustedLender }) => (
          <Field key={id} orientation="horizontal">
            <FieldLabel htmlFor={id}>{name}</FieldLabel>
            <Switch
              id={id}
              checked={isTrustedLender}
              disabled={isPending}
              onCheckedChange={(isTrusted) =>
                run(
                  () =>
                    setTrustedLender({
                      userId: id,
                      isTrustedLender: isTrusted,
                    }),
                  isTrusted
                    ? "Lender marked as trusted"
                    : "Trusted mark removed"
                )
              }
            />
          </Field>
        ))}
      </FieldGroup>
      {error && <FieldError>{error}</FieldError>}
    </section>
  )
}
