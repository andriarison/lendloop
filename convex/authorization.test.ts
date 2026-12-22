import { describe, expect, it } from "vitest"

import { api } from "./_generated/api"
import {
  createNeighbourhood,
  DRILL,
  expectRefusal,
  TODAY,
  freezeClock,
} from "./test.setup"

freezeClock()

describe("signed-out visitors", () => {
  it("see only the name and category of available tools", async () => {
    const { t } = await createNeighbourhood()
    const tools = await t.query(api.tools.listPublic, { today: TODAY })
    expect(tools).toEqual([{ name: DRILL.name, category: DRILL.category }])
  })

  it("cannot list, request or browse the full catalogue", async () => {
    const { t, toolId } = await createNeighbourhood()
    await expectRefusal(
      t.query(api.tools.list, { today: TODAY }),
      "UNAUTHENTICATED"
    )
    await expectRefusal(t.mutation(api.tools.create, DRILL), "UNAUTHENTICATED")
    await expectRefusal(
      t.mutation(api.loans.request, {
        toolId,
        startDate: TODAY,
        endDate: TODAY,
      }),
      "UNAUTHENTICATED"
    )
  })
})

describe("tool ownership", () => {
  it("refuses to edit someone else's tool, even for an admin", async () => {
    const { stranger, admin, toolId } = await createNeighbourhood()
    const edit = { ...DRILL, name: "Mine now", toolId }
    await expectRefusal(stranger.mutation(api.tools.update, edit), "FORBIDDEN")
    await expectRefusal(admin.mutation(api.tools.update, edit), "FORBIDDEN")
  })

  it("refuses to remove someone else's tool", async () => {
    const { stranger, toolId } = await createNeighbourhood()
    await expectRefusal(
      stranger.mutation(api.tools.remove, { toolId }),
      "FORBIDDEN"
    )
  })

  it("lets the owner edit and remove a tool", async () => {
    const { t, lender, toolId } = await createNeighbourhood()
    await lender.mutation(api.tools.update, {
      ...DRILL,
      name: "Hammer drill",
      toolId,
    })
    const [tool] = await t.query(api.tools.listPublic, { today: TODAY })
    expect(tool.name).toBe("Hammer drill")

    await lender.mutation(api.tools.remove, { toolId })
    expect(await t.query(api.tools.listPublic, { today: TODAY })).toEqual([])
  })
})

describe("admin functions", () => {
  it("refuse a regular user", async () => {
    const { t, stranger } = await createNeighbourhood()
    const userId = await t.run(async (ctx) => {
      const user = await ctx.db.query("users").first()
      return user!._id
    })
    await expectRefusal(stranger.query(api.loans.listAll, {}), "FORBIDDEN")
    await expectRefusal(stranger.query(api.users.listLenders, {}), "FORBIDDEN")
    await expectRefusal(
      stranger.mutation(api.users.setTrustedLender, {
        userId,
        isTrustedLender: true,
      }),
      "FORBIDDEN"
    )
  })

  it("let an admin remove a listing, view loans and trust a lender", async () => {
    const { admin, stranger, toolId, requestLoan } = await createNeighbourhood()
    await requestLoan()
    expect(await admin.query(api.loans.listAll, {})).toHaveLength(1)

    const [lender] = await admin.query(api.users.listLenders, {})
    await admin.mutation(api.users.setTrustedLender, {
      userId: lender.id,
      isTrustedLender: true,
    })
    const [tool] = await stranger.query(api.tools.list, { today: TODAY })
    expect(tool.isTrustedLender).toBe(true)

    await admin.mutation(api.tools.remove, { toolId })
    expect(await stranger.query(api.tools.list, { today: TODAY })).toEqual([])
  })

  it("keep the role when a user signs in again", async () => {
    const { admin, stranger } = await createNeighbourhood()
    await admin.mutation(api.users.ensureCurrent, {})
    await stranger.mutation(api.users.ensureCurrent, {})
    expect(await admin.query(api.users.current, {})).toMatchObject({
      role: "admin",
    })
    expect(await stranger.query(api.users.current, {})).toMatchObject({
      role: "user",
    })
  })
})

describe("data minimisation", () => {
  it("never sends an email address to the browser", async () => {
    const { lender, borrower, admin, requestLoan } = await createNeighbourhood()
    await requestLoan()
    const responses = await Promise.all([
      borrower.query(api.tools.list, { today: TODAY }),
      borrower.query(api.loans.listMine, {}),
      lender.query(api.loans.listIncoming, {}),
      admin.query(api.loans.listAll, {}),
      admin.query(api.users.listLenders, {}),
      admin.query(api.users.current, {}),
    ])
    expect(JSON.stringify(responses)).not.toContain("@")
  })
})
