import type { TestConvex } from "convex-test"
import { afterEach, describe, expect, it, vi } from "vitest"

import { api, internal } from "./_generated/api"
import { HTTP_STATUS, NOTIFICATION_RETRY_DELAYS_MS } from "./constants"
import { readSignedBody } from "./model/signatures"
import type schema from "./schema"
import { createNeighborhood, NEXT_WEEK, freezeClock } from "./test.setup"

freezeClock()
afterEach(() => vi.unstubAllGlobals())

const SERVER_ERROR = 500

function stubN8n(answer: () => Promise<Response>) {
  const fetchMock = vi.fn(async (url: URL, init: RequestInit) => {
    requests.push(new Request(url, init))
    return await answer()
  })
  const requests: Request[] = []
  vi.stubGlobal("fetch", fetchMock)
  return requests
}

const accept = async () => new Response(null, { status: HTTP_STATUS.ok })
const crash = async () => new Response(null, { status: SERVER_ERROR })
const refuseConnection = async () => {
  throw new TypeError("fetch failed")
}

// Runs the dispatch that is due after `delay`, then the send it schedules.
async function elapse(t: TestConvex<typeof schema>, delay = 1) {
  for (const step of [delay, 1]) {
    vi.advanceTimersByTime(step)
    await t.finishInProgressScheduledFunctions()
  }
}

describe("notifying n8n", () => {
  it("sends a signed payload with only the fields it needs", async () => {
    const requests = stubN8n(accept)
    const { t, requestLoan } = await createNeighborhood()
    await requestLoan()
    await elapse(t)
    await elapse(t, NOTIFICATION_RETRY_DELAYS_MS[0])

    expect(requests).toHaveLength(1)
    const signedAt = Number(requests[0].headers.get("x-lendloop-timestamp"))
    const body = await readSignedBody(
      requests[0],
      "test-outbound-secret",
      signedAt
    )
    expect(JSON.parse(body!)).toEqual({
      ...NEXT_WEEK,
      eventId: expect.any(String),
      kind: "loan_requested",
      toolName: "Cordless drill",
      recipient: { name: "Lea", email: "lea@example.com" },
    })
  })

  it("tells the borrower about each status change", async () => {
    const requests = stubN8n(accept)
    const { t, lender, requestLoan } = await createNeighborhood()
    const loanId = await requestLoan()
    await elapse(t)
    await lender.mutation(api.loans.approve, { loanId })
    await elapse(t)
    await lender.mutation(api.loans.markReturned, { loanId })
    await elapse(t)

    const events = await Promise.all(requests.map((request) => request.json()))
    expect(events.map(({ kind, recipient }) => [kind, recipient.name])).toEqual(
      [
        ["loan_requested", "Lea"],
        ["loan_approved", "Bao"],
        ["loan_returned", "Bao"],
      ]
    )
  })
})

describe("when n8n is down", () => {
  it("keeps the loan, shows the notification as pending, then recovers", async () => {
    stubN8n(refuseConnection)
    const { t, borrower, requestLoan } = await createNeighborhood()
    await requestLoan()
    await elapse(t)

    const [loan] = await borrower.query(api.loans.listMine, {})
    expect(loan.status).toBe("pending")
    expect(loan.activity[0]).toMatchObject({ state: "pending", attempts: 1 })

    stubN8n(accept)
    await elapse(t, NOTIFICATION_RETRY_DELAYS_MS[0])
    const [recovered] = await borrower.query(api.loans.listMine, {})
    expect(recovered.activity[0]).toMatchObject({
      state: "delivered",
      attempts: 2,
    })
  })

  it("marks the notification as failed after the last attempt", async () => {
    const requests = stubN8n(crash)
    const { t, requestLoan } = await createNeighborhood()
    await requestLoan()
    await elapse(t)
    for (const delay of NOTIFICATION_RETRY_DELAYS_MS) await elapse(t, delay)

    expect(requests).toHaveLength(NOTIFICATION_RETRY_DELAYS_MS.length)
    const failed = await t.run((ctx) => ctx.db.query("notifications").first())
    expect(failed).toMatchObject({
      state: "failed",
      lastError: "n8n answered 500",
    })

    stubN8n(accept)
    expect(await t.mutation(internal.notifications.retryFailed, {})).toBe(1)
    await elapse(t)
    const retried = await t.run((ctx) => ctx.db.query("notifications").first())
    expect(retried?.state).toBe("delivered")
  })
})
