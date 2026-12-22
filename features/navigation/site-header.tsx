"use client"

import { UserButton } from "@clerk/nextjs"
import { ArrowsClockwiseIcon } from "@phosphor-icons/react"
import { Authenticated, Unauthenticated } from "convex/react"
import Link from "next/link"

import { SignInAction } from "@/features/auth/sign-in-action"

export function SiteHeader() {
  return (
    <header className="border-b">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-4 px-4">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <ArrowsClockwiseIcon
            aria-hidden
            weight="bold"
            className="size-5 text-primary"
          />
          LendLoop
        </Link>
        <Unauthenticated>
          <SignInAction>Sign in</SignInAction>
        </Unauthenticated>
        <Authenticated>
          <UserButton />
        </Authenticated>
      </div>
    </header>
  )
}
