"use client"

import { LockIcon } from "@phosphor-icons/react"

import { EmptyState } from "@/components/empty-state"
import { PageHeader } from "@/components/page-header"
import { useCurrentUser } from "@/features/auth/use-current-user"

import { AllLoans } from "./all-loans"
import { TrustedLenders } from "./trusted-lenders"

export function AdminPanel() {
  const user = useCurrentUser()

  if (user?.role !== "admin") {
    return (
      <EmptyState
        icon={LockIcon}
        title="Admins only"
        description="Ask an admin for access to this page."
      />
    )
  }

  return (
    <>
      <PageHeader
        title="Admin"
        description="Mark trusted lenders and follow every loan. Remove a listing from Browse tools."
      />
      <TrustedLenders />
      <AllLoans />
    </>
  )
}
