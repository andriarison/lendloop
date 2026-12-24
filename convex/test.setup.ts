/// <reference types="vite/client" />
import { convexTest, type TestConvex } from "convex-test"
import { ConvexError } from "convex/values"
import { afterEach, beforeEach, expect, vi } from "vitest"

import { api, internal } from "./_generated/api"
import type { Id } from "./_generated/dataModel"
import type { ErrorCode } from "./model/errors"
import {
  SIGNATURE_HEADER,
  signMessage,
  TIMESTAMP_HEADER,
  toUnixSeconds,
} from "./model/signatures"
import schema from "./schema"

const modules = import.meta.glob([
  "./**/*.ts",
  "./_generated/*.js",
  "!./**/*.d.ts",
  "!./**/*.test.ts",
  "!./test.setup.ts",
])

export const TODAY = "2026-06-15"
export const NEXT_WEEK = { startDate: "2026-06-22", endDate: "2026-06-24" }

export const DRILL = {
  name: "Cordless drill",
  category: "power_tools",
  condition: "good",
  description: "18 V, two batteries.",
} as const

export function freezeClock() {
  beforeEach(() => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date(`${TODAY}T10:00:00Z`))
  })
  afterEach(() => {
    vi.useRealTimers()
  })
}

// Runs the functions that are due after `delay`, then the ones they schedule.
export async function elapse(t: TestConvex<typeof schema>, delay = 1) {
  for (const step of [delay, 1]) {
    vi.advanceTimersByTime(step)
    await t.finishInProgressScheduledFunctions()
  }
}

export async function createNeighborhood() {
  const t = convexTest(schema, modules)

  async function signUp(name: string) {
    const user = t.withIdentity({
      name,
      email: `${name.toLowerCase()}@example.com`,
      tokenIdentifier: `https://clerk.test|${name}`,
    })
    await user.mutation(api.users.ensureCurrent, {})
    return user
  }

  const lender = await signUp("Lea")
  const borrower = await signUp("Bao")
  const stranger = await signUp("Sam")
  const admin = await signUp("Ada")
  await t.mutation(internal.users.setRole, {
    email: "ada@example.com",
    role: "admin",
  })

  const toolId = await lender.mutation(api.tools.create, DRILL)

  function requestLoan(range = NEXT_WEEK, user = borrower) {
    return user.mutation(api.loans.request, { toolId, ...range })
  }

  async function approveLoan(range = NEXT_WEEK) {
    const loanId = await requestLoan(range)
    await lender.mutation(api.loans.approve, { loanId })
    return loanId
  }

  async function makeOverdue(loanId: Id<"loans">) {
    await t.run(async (ctx) => {
      await ctx.db.patch("loans", loanId, {
        startDate: "2026-06-01",
        endDate: "2026-06-12",
      })
    })
  }

  return {
    t,
    lender,
    borrower,
    stranger,
    admin,
    toolId,
    requestLoan,
    approveLoan,
    makeOverdue,
  }
}

export async function expectRefusal(
  promise: Promise<unknown>,
  code: ErrorCode
) {
  const error = await promise.then(
    () => null,
    (reason: unknown) => reason
  )
  expect(error).toBeInstanceOf(ConvexError)
  expect((error as ConvexError<{ code: string }>).data).toMatchObject({ code })
}

type SignedRequestOptions = {
  method: "GET" | "POST"
  body?: string
  secret?: string
  signedAt?: number
  signedPath?: string
}

export async function signedRequest(
  path: string,
  {
    method,
    body = "",
    secret = "test-inbound-secret",
    signedAt = Date.now(),
    signedPath = path,
  }: SignedRequestOptions
): Promise<RequestInit> {
  const timestamp = toUnixSeconds(signedAt)
  const signature = await signMessage(secret, {
    timestamp,
    path: signedPath,
    body,
  })
  return {
    method,
    headers: {
      [TIMESTAMP_HEADER]: String(timestamp),
      [SIGNATURE_HEADER]: signature,
    },
    ...(method === "POST" ? { body } : {}),
  }
}
