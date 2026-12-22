"use client"

import { useAuth } from "@clerk/nextjs"
import Link from "next/link"

import { Button } from "@/components/ui/button"

import { SignInAction } from "./sign-in-action"

export function SignInPrompt() {
  const { isLoaded, isSignedIn } = useAuth()

  return (
    <div className="min-h-9">
      {isLoaded && !isSignedIn && (
        <SignInAction size="lg">Sign in to lend or borrow</SignInAction>
      )}
      {isSignedIn && (
        <Button size="lg" nativeButton={false} render={<Link href="/tools" />}>
          Browse tools
        </Button>
      )}
    </div>
  )
}
