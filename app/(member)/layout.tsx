import { auth } from "@clerk/nextjs/server"
import type { Metadata } from "next"
import type { ReactNode } from "react"

import { MemberGate } from "@/features/auth/member-gate"
import { MemberNav } from "@/features/navigation/member-nav"

export const metadata: Metadata = { robots: { index: false } }

// Redirects visitors early. Convex functions enforce the real access rules.
export default async function MemberLayout({
  children,
}: {
  children: ReactNode
}) {
  await auth.protect()

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-8 px-4 py-6">
      <MemberNav />
      <main className="flex flex-col gap-6">
        <MemberGate>{children}</MemberGate>
      </main>
    </div>
  )
}
