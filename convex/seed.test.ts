import { expect, it } from "vitest"

import { api, internal } from "./_generated/api"
import { createNeighborhood, freezeClock, TODAY } from "./test.setup"

freezeClock()

it("adds the sample tools and one overdue loan only once", async () => {
  const { t, borrower } = await createNeighborhood()
  const options = { overdueBorrowerEmail: "bao@example.com" }

  await t.mutation(internal.seed.run, options)
  await t.mutation(internal.seed.run, options)

  const tools = await borrower.query(api.tools.list, { today: TODAY })
  expect(tools).toHaveLength(13)
  const loans = await borrower.query(api.loans.listMine, {})
  expect(loans).toHaveLength(1)
  expect(loans[0]).toMatchObject({ status: "approved", endDate: "2026-06-13" })
})
