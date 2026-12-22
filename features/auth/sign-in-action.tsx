"use client"

import { SignInButton } from "@clerk/nextjs"
import type { ComponentProps } from "react"

import { Button } from "@/components/ui/button"

type SignInActionProps = {
  children: string
  size?: ComponentProps<typeof Button>["size"]
}

export function SignInAction({ children, size }: SignInActionProps) {
  return (
    <SignInButton
      mode="modal"
      forceRedirectUrl="/tools"
      signUpForceRedirectUrl="/tools"
    >
      <Button size={size}>{children}</Button>
    </SignInButton>
  )
}
