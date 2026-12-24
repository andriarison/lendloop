import type { NextConfig } from "next"

const CLERK_SECRET_KEY_PATTERN = /^sk_(test|live)_[A-Za-z0-9]+$/

const clerkSecretKey = process.env.CLERK_SECRET_KEY
if (clerkSecretKey && !CLERK_SECRET_KEY_PATTERN.test(clerkSecretKey)) {
  throw new Error(
    "CLERK_SECRET_KEY is not a complete key. Copy it again with the copy button in the Clerk dashboard."
  )
}

const nextConfig: NextConfig = {
  experimental: { agentUpgrade: false },
}

export default nextConfig
