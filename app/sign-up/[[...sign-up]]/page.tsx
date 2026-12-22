import { SignUp } from "@clerk/nextjs"
import type { Metadata } from "next"
import { Suspense } from "react"

export const metadata: Metadata = {
  title: "Sign up",
  robots: { index: false },
}

export default function SignUpPage() {
  return (
    <main className="flex justify-center px-4 py-12">
      <Suspense>
        <SignUp />
      </Suspense>
    </main>
  )
}
