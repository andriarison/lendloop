"use client"

import { Authenticated, Unauthenticated } from "convex/react"
import Link from "next/link"

import { Button } from "@/components/ui/button"

import { SignInAction } from "./sign-in-action"

export function SignInPrompt() {
  return (
    <div className="min-h-9">
      <Unauthenticated>
        <SignInAction size="lg">Sign in to lend or borrow</SignInAction>
      </Unauthenticated>
      <Authenticated>
        <Button size="lg" nativeButton={false} render={<Link href="/tools" />}>
          Browse tools
        </Button>
      </Authenticated>
    </div>
  )
}
