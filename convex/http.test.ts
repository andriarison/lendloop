import { describe, expect, it } from "vitest"

import { api } from "./_generated/api"
import {
  HTTP_STATUS,
  MS_PER_SECOND,
  SIGNATURE_TOLERANCE_SECONDS,
} from "./constants"
import {
  createNeighbourhood,
  signedRequest,
  TODAY,
  freezeClock,
} from "./test.setup"

freezeClock()

const OVERDUE_PATH = "/automation/overdue-loans"
const REMINDERS_PATH = "/automation/reminders"
const EXPIRED_MS = (SIGNATURE_TOLERANCE_SECONDS + 1) * MS_PER_SECOND

async function createOverdueLoan() {
  const neighbourhood = await createNeighbourhood()
  const loanId = await neighbourhood.approveLoan()
  await neighbourhood.makeOverdue(loanId)

  async function report(status: "sent" | "failed") {
    const body = JSON.stringify({ loanId, reminderDate: TODAY, status })
    return await neighbourhood.t.fetch(
      REMINDERS_PATH,
      await signedRequest(REMINDERS_PATH, { method: "POST", body })
    )
  }

  async function fetchOverdue() {
    const response = await neighbourhood.t.fetch(
      OVERDUE_PATH,
      await signedRequest(OVERDUE_PATH, { method: "GET" })
    )
    return (await response.json()).loans
  }

  function countReminders() {
    return neighbourhood.t.run(
      async (ctx) => (await ctx.db.query("reminders").take(10)).length
    )
  }

  return { ...neighbourhood, loanId, report, fetchOverdue, countReminders }
}

describe("signature checks", () => {
  it("refuse an unsigned request", async () => {
    const { t } = await createNeighbourhood()
    const response = await t.fetch(OVERDUE_PATH, { method: "GET" })
    expect(response.status).toBe(HTTP_STATUS.unauthorized)
  })

  it.each([
    ["a forged signature", { secret: "wrong-secret" }],
    ["an expired signature", { signedAt: Date.parse(TODAY) }],
    ["a signature made for another path", { signedPath: REMINDERS_PATH }],
  ])("refuse %s", async (_case, options) => {
    const { t } = await createNeighbourhood()
    const response = await t.fetch(
      OVERDUE_PATH,
      await signedRequest(OVERDUE_PATH, { method: "GET", ...options })
    )
    expect(response.status).toBe(HTTP_STATUS.unauthorized)
  })

  it("refuse a body that changed after signing", async () => {
    const { t, loanId, countReminders } = await createOverdueLoan()
    const body = JSON.stringify({
      loanId,
      reminderDate: TODAY,
      status: "failed",
    })
    const request = await signedRequest(REMINDERS_PATH, {
      method: "POST",
      body,
    })
    const response = await t.fetch(REMINDERS_PATH, {
      ...request,
      body: body.replace("failed", "sent"),
    })
    expect(response.status).toBe(HTTP_STATUS.unauthorized)
    expect(await countReminders()).toBe(0)
  })

  it("refuse a captured request replayed after the time window", async () => {
    const { t, loanId, countReminders } = await createOverdueLoan()
    const request = await signedRequest(REMINDERS_PATH, {
      method: "POST",
      body: JSON.stringify({ loanId, reminderDate: TODAY, status: "sent" }),
      signedAt: Date.now() - EXPIRED_MS,
    })
    const response = await t.fetch(REMINDERS_PATH, request)
    expect(response.status).toBe(HTTP_STATUS.unauthorized)
    expect(await countReminders()).toBe(0)
  })
})

describe("overdue loans", () => {
  it("list only the fields a reminder needs", async () => {
    const { loanId, fetchOverdue } = await createOverdueLoan()
    expect(await fetchOverdue()).toEqual([
      {
        loanId,
        reminderDate: TODAY,
        toolName: "Cordless drill",
        endDate: "2026-06-12",
        daysOverdue: 3,
        borrower: { name: "Bao", email: "bao@example.com" },
      },
    ])
  })

  it("leave out returned loans", async () => {
    const { lender, loanId, fetchOverdue } = await createOverdueLoan()
    await lender.mutation(api.loans.markReturned, { loanId })
    expect(await fetchOverdue()).toEqual([])
  })
})

describe("reminder write-back", () => {
  it("records the same reminder once, even when it is sent twice", async () => {
    const { report, fetchOverdue, countReminders } = await createOverdueLoan()
    expect(await (await report("sent")).json()).toEqual({ result: "recorded" })
    expect(await (await report("sent")).json()).toEqual({ result: "duplicate" })
    expect(await countReminders()).toBe(1)
    expect(await fetchOverdue()).toEqual([])
  })

  it("lets a failed reminder be retried the same day", async () => {
    const { borrower, report, fetchOverdue, countReminders } =
      await createOverdueLoan()
    await report("failed")
    expect(await fetchOverdue()).toHaveLength(1)

    await report("sent")
    expect(await countReminders()).toBe(1)
    const [loan] = await borrower.query(api.loans.listMine, {})
    expect(loan.activity).toContainEqual(
      expect.objectContaining({ type: "reminder", status: "sent" })
    )
  })

  it("refuses an invalid body and an unknown loan", async () => {
    const { t } = await createNeighbourhood()
    const send = async (body: string) =>
      await t.fetch(
        REMINDERS_PATH,
        await signedRequest(REMINDERS_PATH, { method: "POST", body })
      )
    const unknownLoan = JSON.stringify({
      loanId: "unknown",
      reminderDate: TODAY,
      status: "sent",
    })
    expect((await send("not json")).status).toBe(HTTP_STATUS.badRequest)
    expect((await send(unknownLoan)).status).toBe(HTTP_STATUS.notFound)
  })
})
