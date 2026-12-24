import { afterEach, describe, expect, it, vi } from "vitest"

import { api, internal } from "./_generated/api"
import {
  DEMO_ANSWER_DELAY_MS,
  DEMO_REQUEST_DELAY_MS,
  HTTP_STATUS,
  MS_PER_DAY,
  MS_PER_SECOND,
} from "./constants"
import {
  createNeighborhood,
  DRILL,
  elapse,
  freezeClock,
  NEXT_WEEK,
  TODAY,
} from "./test.setup"

freezeClock()
afterEach(() => vi.unstubAllGlobals())

async function createDemoNeighborhood() {
  vi.stubGlobal("fetch", async () => {
    return new Response(null, { status: HTTP_STATUS.ok })
  })
  const neighborhood = await createNeighborhood()
  await neighborhood.t.mutation(internal.seed.run, {})
  return neighborhood
}

describe("demo neighbors", () => {
  it("approve a free tool, then confirm its return after the last day", async () => {
    const { t, borrower } = await createDemoNeighborhood()
    const tools = await borrower.query(api.tools.list, { today: TODAY })
    const tent = tools.find(({ name }) => name === "Two-person tent")!
    await borrower.mutation(api.loans.request, {
      toolId: tent.id,
      ...NEXT_WEEK,
    })
    const getStatus = async () =>
      (await borrower.query(api.loans.listMine, {}))[0].status

    expect(await getStatus()).toBe("pending")
    await elapse(t, DEMO_ANSWER_DELAY_MS)
    expect(await getStatus()).toBe("approved")

    const lastDayEnd = Date.parse(NEXT_WEEK.endDate) + MS_PER_DAY
    await elapse(t, lastDayEnd - Date.now() - MS_PER_SECOND)
    expect(await getStatus()).toBe("approved")
    await elapse(t, MS_PER_SECOND)
    expect(await getStatus()).toBe("returned")
  })

  it("ask for a tool that a member lists", async () => {
    const { t, lender } = await createDemoNeighborhood()
    await lender.mutation(api.tools.create, { ...DRILL, name: "Wheelbarrow" })
    expect(await lender.query(api.loans.listIncoming, {})).toEqual([])

    await elapse(t, DEMO_REQUEST_DELAY_MS)
    const [loan] = await lender.query(api.loans.listIncoming, {})
    expect(loan).toMatchObject({
      toolName: "Wheelbarrow",
      borrowerName: "Noah Kim (demo)",
      status: "pending",
    })
  })

  it("never answer for a real lender", async () => {
    const { t, borrower, requestLoan } = await createDemoNeighborhood()
    await requestLoan()
    await elapse(t, DEMO_ANSWER_DELAY_MS)

    const [loan] = await borrower.query(api.loans.listMine, {})
    expect(loan.status).toBe("pending")
  })
})

it("tells each member about their own open loan on a tool", async () => {
  const { borrower, stranger, requestLoan, approveLoan } =
    await createNeighborhood()
  const getStatus = async (user: typeof borrower) =>
    (await user.query(api.tools.list, { today: TODAY }))[0].myLoanStatus

  expect(await getStatus(borrower)).toBeNull()
  await requestLoan()
  expect(await getStatus(borrower)).toBe("pending")
  await approveLoan({ startDate: "2026-06-27", endDate: "2026-06-28" })
  expect(await getStatus(borrower)).toBe("approved")
  expect(await getStatus(stranger)).toBeNull()
})
