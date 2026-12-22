"use client"

import { useAuth, UserButton } from "@clerk/nextjs"
import Link from "next/link"

import { LogoMark } from "@/components/logo-mark"
import { SignInAction } from "@/features/auth/sign-in-action"

export function SiteHeader() {
  const { isLoaded, isSignedIn } = useAuth()

  return (
    <header className="border-b">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-4 px-4">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <LogoMark className="size-6" />
          LendLoop
        </Link>
        {isLoaded &&
          (isSignedIn ? <UserButton /> : <SignInAction>Sign in</SignInAction>)}
      </div>
    </header>
  )
}
