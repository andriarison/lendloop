"use client"

import { useAuth } from "@clerk/nextjs"
import { UserCircleIcon } from "@phosphor-icons/react"
import { useConvexAuth, useMutation } from "convex/react"
import { type ReactNode, useEffect, useState } from "react"

import { CardGridSkeleton } from "@/components/card-grid-skeleton"
import { EmptyState } from "@/components/empty-state"
import { api } from "@/convex/_generated/api"
import { getErrorMessage } from "@/lib/errors"

import { SignInAction } from "./sign-in-action"
import { useCurrentUser } from "./use-current-user"

export function MemberGate({ children }: { children: ReactNode }) {
  const { isSignedIn } = useAuth()
  const { isAuthenticated, isLoading } = useConvexAuth()
  const ensureCurrent = useMutation(api.users.ensureCurrent)
  const user = useCurrentUser()
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!isAuthenticated) return
    ensureCurrent().catch((reason: unknown) =>
      setError(getErrorMessage(reason))
    )
  }, [isAuthenticated, ensureCurrent])

  if (error) {
    return (
      <EmptyState
        icon={UserCircleIcon}
        title="Unable to open your account"
        description={error}
      />
    )
  }
  if (isSignedIn && !isLoading && !isAuthenticated) {
    return (
      <EmptyState
        icon={UserCircleIcon}
        title="Unable to confirm your session"
        description="Reload the page. If this continues, check that the Convex integration is active in Clerk."
      />
    )
  }
  if (!isLoading && !isAuthenticated) {
    return (
      <EmptyState
        icon={UserCircleIcon}
        title="Sign in to continue"
        description="Lending and borrowing are open to signed-in neighbors."
        action={<SignInAction>Sign in</SignInAction>}
      />
    )
  }
  return user ? children : <CardGridSkeleton />
}
