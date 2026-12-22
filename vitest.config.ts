import { defineConfig } from "vitest/config"

export default defineConfig({
  test: {
    environment: "edge-runtime",
    include: ["convex/**/*.test.ts", "n8n/**/*.test.ts"],
    unstubGlobals: true,
    server: { deps: { inline: ["convex-test"] } },
    env: {
      CLERK_JWT_ISSUER_DOMAIN: "https://clerk.test",
      N8N_WEBHOOK_URL: "https://n8n.test/webhook/loan-events",
      CONVEX_TO_N8N_SECRET: "test-outbound-secret",
      N8N_TO_CONVEX_SECRET: "test-inbound-secret",
    },
  },
})
