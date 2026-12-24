import { describe, expect, it } from "vitest"

import { api } from "./_generated/api"
import {
  createNeighborhood,
  DRILL,
  expectRefusal,
  NEXT_WEEK,
  TODAY,
  freezeClock,
} from "./test.setup"

freezeClock()

const OVERLAPPING = { startDate: "2026-06-24", endDate: "2026-06-26" }
const FOLLOWING = { startDate: "2026-06-25", endDate: "2026-06-26" }

describe("requesting a loan", () => {
  it("refuses to borrow your own tool", async () => {
    const { lender, requestLoan } = await createNeighborhood()
    await expectRefusal(requestLoan(NEXT_WEEK, lender), "FORBIDDEN")
  })

  it.each([
    ["a past start", { startDate: "2026-06-14", endDate: "2026-06-16" }],
    ["an end before the start", { startDate: "2026-06-20", endDate: TODAY }],
    ["an impossible date", { startDate: "2026-06-31", endDate: "2026-07-02" }],
  ])("refuses %s", async (_case, range) => {
    const { requestLoan } = await createNeighborhood()
    await expectRefusal(requestLoan(range), "INVALID_INPUT")
  })

  it("refuses dates that are already booked", async () => {
    const { requestLoan, approveLoan } = await createNeighborhood()
    await approveLoan()
    await expectRefusal(requestLoan(OVERLAPPING), "CONFLICT")
    await expect(requestLoan(FOLLOWING)).resolves.toBeDefined()
  })

  it("refuses a repeated request but keeps other borrowers free to ask", async () => {
    const { requestLoan, stranger } = await createNeighborhood()
    await requestLoan()
    await expectRefusal(requestLoan(OVERLAPPING), "CONFLICT")
    await expect(requestLoan(OVERLAPPING, stranger)).resolves.toBeDefined()
  })

  it("treats an overdue tool as booked until it is returned", async () => {
    const { lender, requestLoan, approveLoan, makeOverdue } =
      await createNeighborhood()
    const loanId = await approveLoan()
    await makeOverdue(loanId)
    const today = { startDate: TODAY, endDate: TODAY }

    await expectRefusal(requestLoan(today), "CONFLICT")
    await lender.mutation(api.loans.markReturned, { loanId })
    await expect(requestLoan(today)).resolves.toBeDefined()
  })
})

describe("listing loans", () => {
  it("shows the tool with its category to both sides", async () => {
    const { lender, borrower, requestLoan } = await createNeighborhood()
    await requestLoan()
    const tool = { toolName: DRILL.name, toolCategory: DRILL.category }

    const [asked] = await borrower.query(api.loans.listMine, {})
    const [received] = await lender.query(api.loans.listIncoming, {})
    expect(asked).toMatchObject(tool)
    expect(received).toMatchObject(tool)
  })
})

describe("answering a request", () => {
  it("refuses to approve two loans with overlapping dates", async () => {
    const { lender, stranger, requestLoan } = await createNeighborhood()
    const first = await requestLoan()
    const second = await requestLoan(OVERLAPPING, stranger)

    await lender.mutation(api.loans.approve, { loanId: first })
    await expectRefusal(
      lender.mutation(api.loans.approve, { loanId: second }),
      "CONFLICT"
    )
  })

  it("refuses anyone but the lender", async () => {
    const { borrower, stranger, admin, requestLoan } =
      await createNeighborhood()
    const loanId = await requestLoan()

    for (const user of [borrower, stranger, admin]) {
      for (const action of [
        api.loans.approve,
        api.loans.decline,
        api.loans.markReturned,
      ]) {
        await expectRefusal(user.mutation(action, { loanId }), "FORBIDDEN")
      }
    }
  })

  it("shows a loan only to its lender and its borrower", async () => {
    const { lender, borrower, stranger, requestLoan } =
      await createNeighborhood()
    await requestLoan()
    expect(await borrower.query(api.loans.listMine, {})).toHaveLength(1)
    expect(await lender.query(api.loans.listIncoming, {})).toHaveLength(1)
    expect(await stranger.query(api.loans.listMine, {})).toEqual([])
    expect(await stranger.query(api.loans.listIncoming, {})).toEqual([])
  })
})

describe("status transitions", () => {
  it("refuses to return a loan that was never approved", async () => {
    const { lender, requestLoan } = await createNeighborhood()
    const loanId = await requestLoan()
    await expectRefusal(
      lender.mutation(api.loans.markReturned, { loanId }),
      "CONFLICT"
    )
  })

  it("refuses to reopen a declined loan", async () => {
    const { lender, requestLoan } = await createNeighborhood()
    const loanId = await requestLoan()
    await lender.mutation(api.loans.decline, { loanId })
    await expectRefusal(
      lender.mutation(api.loans.approve, { loanId }),
      "CONFLICT"
    )
  })

  it("refuses to approve, decline or return a loan twice", async () => {
    const { lender, approveLoan } = await createNeighborhood()
    const loanId = await approveLoan()
    await expectRefusal(
      lender.mutation(api.loans.approve, { loanId }),
      "CONFLICT"
    )
    await expectRefusal(
      lender.mutation(api.loans.decline, { loanId }),
      "CONFLICT"
    )
    await lender.mutation(api.loans.markReturned, { loanId })
    await expectRefusal(
      lender.mutation(api.loans.markReturned, { loanId }),
      "CONFLICT"
    )
  })

  it("declines pending requests when the tool is removed", async () => {
    const { lender, borrower, toolId, requestLoan } = await createNeighborhood()
    await requestLoan()
    await lender.mutation(api.tools.remove, { toolId })
    const [loan] = await borrower.query(api.loans.listMine, {})
    expect(loan.status).toBe("declined")
  })
})
