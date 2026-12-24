// @vitest-environment node
import { describe, expect, it } from "vitest"

import { SIGNATURE_TOLERANCE_SECONDS } from "../convex/constants"
import { signMessage, toUnixSeconds } from "../convex/model/signatures"
import errorHandler from "./workflows/error-handler.json"
import loanEvents from "./workflows/loan-events.json"
import overdueReminders from "./workflows/overdue-reminders.json"

const SECRET = "test-outbound-secret"
const PATH = "/webhook/loan-events"
const BODY = JSON.stringify({ eventId: "event-1", toolName: "Drill – 18 V" })

const checkSignature = new Function(
  "$json",
  loanEvents.nodes.find(({ name }) => name === "Check signature")!.parameters
    .jsCode as string
)

async function check({ signedWith = SECRET, sentBody = BODY, age = 0 }) {
  const timestamp = toUnixSeconds(Date.now()) - age
  const message = { timestamp, path: PATH }
  return checkSignature({
    rawBody: sentBody,
    signature: await signMessage(SECRET, { ...message, body: sentBody }),
    headers: {
      "x-lendloop-timestamp": String(timestamp),
      "x-lendloop-signature": await signMessage(signedWith, {
        ...message,
        body: BODY,
      }),
    },
  }).json
}

describe("signature check in the loan events workflow", () => {
  it("accepts an event signed by Convex", async () => {
    expect(await check({})).toMatchObject({ isValid: true, eventId: "event-1" })
  })

  it.each([
    ["a forged signature", { signedWith: "wrong-secret" }],
    ["a changed body", { sentBody: BODY.replace("event-1", "event-2") }],
    ["an expired event", { age: SIGNATURE_TOLERANCE_SECONDS + 1 }],
  ])("rejects %s and drops its content", async (_case, options) => {
    expect(await check(options)).toEqual({ isValid: false })
  })

  it("rejects an event without headers", () => {
    const result = checkSignature({
      rawBody: BODY,
      signature: "a",
      headers: {},
    })
    expect(result.json).toEqual({ isValid: false })
  })
})

describe("exported workflows", () => {
  it("reference credentials by id and hold no secret", () => {
    const exported = JSON.stringify([loanEvents, overdueReminders])
    expect(exported).toContain('"id":"lendloopOutbound"')
    expect(exported).not.toMatch(/hmacSecret|[0-9a-f]{64}/)
  })

  it("send failures to the error workflow", () => {
    for (const { settings } of [loanEvents, overdueReminders]) {
      expect(settings.errorWorkflow).toBe(errorHandler.id)
    }
  })

  it("give up on a call only after three tries", () => {
    const calls = overdueReminders.nodes.filter(
      ({ type }) => type === "n8n-nodes-base.httpRequest"
    )
    expect(calls).toHaveLength(2)
    for (const call of calls) {
      expect(call).toMatchObject({ retryOnFail: true, maxTries: 3 })
    }
  })

  it("answers webhooks with numeric status codes", () => {
    const codes = loanEvents.nodes
      .filter(({ type }) => type === "n8n-nodes-base.respondToWebhook")
      .map(({ parameters }) => parameters.options?.responseCode)
    expect(codes).toEqual([401, 200, 200])
  })
})
