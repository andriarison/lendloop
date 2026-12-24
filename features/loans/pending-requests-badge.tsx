"use client"

import { useQuery } from "convex/react"

import { Badge } from "@/components/ui/badge"
import { api } from "@/convex/_generated/api"
import { useCurrentUser } from "@/features/auth/use-current-user"

export function PendingRequestsBadge() {
  const user = useCurrentUser()
  const loans = useQuery(api.loans.listIncoming, user ? {} : "skip")
  const count = loans?.filter(({ status }) => status === "pending").length

  if (!count) return null
  return (
    <Badge className="tabular-nums">
      {count}
      <span className="sr-only"> to answer</span>
    </Badge>
  )
}
