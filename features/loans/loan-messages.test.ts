import { expect, it } from "vitest"

import type { Loan } from "./loan-labels"
import { describeLoanChanges, describeNextStep } from "./loan-messages"

const TODAY = "2026-06-15"
const LOAN: Loan = {
  id: "loan" as Loan["id"],
  status: "pending",
  startDate: "2026-06-22",
  endDate: "2026-06-24",
  toolName: "Cordless drill",
  toolCategory: "power_tools",
  lenderName: "Lea",
  borrowerName: "Bao",
  activity: [],
}
const APPROVED: Loan = { ...LOAN, status: "approved" }

it.each([
  [LOAN, "Lea has not answered yet."],
  [APPROVED, "Pick it up on Jun 22 and bring it back by Jun 24."],
  [{ ...APPROVED, startDate: TODAY }, "Bring it back by Jun 24."],
  [
    { ...APPROVED, endDate: "2026-06-14" },
    "It was due back on Jun 14. Return it to Lea.",
  ],
])("tells the borrower what to do next", (loan, message) => {
  expect(describeNextStep(loan, "borrower", TODAY)).toBe(message)
})

it("tells the lender who is waiting", () => {
  expect(describeNextStep(LOAN, "lender", TODAY)).toBe(
    "Bao is waiting for your answer."
  )
})

it("alerts each side only about what the other one did", () => {
  expect(describeLoanChanges([LOAN], [APPROVED], "borrower")).toEqual([
    "Lea approved: Cordless drill",
  ])
  expect(describeLoanChanges([], [LOAN], "borrower")).toEqual([])
  expect(describeLoanChanges([], [LOAN], "lender")).toEqual([
    "Bao asks to borrow: Cordless drill",
  ])
  expect(describeLoanChanges([LOAN], [APPROVED], "lender")).toEqual([])
})
