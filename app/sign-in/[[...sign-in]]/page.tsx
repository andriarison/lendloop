import { SignIn } from "@clerk/nextjs"
import type { Metadata } from "next"
import { Suspense } from "react"

export const metadata: Metadata = {
  title: "Sign in",
  robots: { index: false },
}

export default function SignInPage() {
  return (
    <main className="flex justify-center px-4 py-12">
      <Suspense>
        <SignIn />
      </Suspense>
    </main>
  )
}
