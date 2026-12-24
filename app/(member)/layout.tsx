import type { Metadata } from "next"
import type { ReactNode } from "react"

import { ErrorBoundary } from "@/components/error-state"
import { MemberGate } from "@/features/auth/member-gate"
import { LoanAlerts } from "@/features/loans/loan-alerts"
import { MemberNav } from "@/features/navigation/member-nav"

export const metadata: Metadata = { robots: { index: false } }

// Convex functions enforce the access rules. A redirect from here would loop
// with the sign-in page whenever Next.js cannot verify a session.
export default function MemberLayout({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-8 px-4 py-6">
      <MemberNav />
      <main className="flex flex-col gap-6">
        <ErrorBoundary title="Unable to load this page">
          <MemberGate>
            <LoanAlerts />
            {children}
          </MemberGate>
        </ErrorBoundary>
      </main>
    </div>
  )
}
