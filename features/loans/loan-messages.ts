import { formatDay } from "@/lib/dates"

import type { Loan } from "./loan-labels"

export type LoanSide = "borrower" | "lender"

function describeBorrowerStep(loan: Loan, today: string): string {
  const { lenderName, status } = loan
  const [firstDay, lastDay] = [loan.startDate, loan.endDate].map(formatDay)

  if (status === "pending") return `${lenderName} has not answered yet.`
  if (status === "declined") return "Try other dates or another tool."
  if (status === "returned") return "This loan is closed."
  if (loan.endDate < today) {
    return `It was due back on ${lastDay}. Return it to ${lenderName}.`
  }
  return loan.startDate > today
    ? `Pick it up on ${firstDay} and bring it back by ${lastDay}.`
    : `Bring it back by ${lastDay}.`
}

function describeLenderStep(loan: Loan, today: string): string {
  const { borrowerName, status } = loan
  const [firstDay, lastDay] = [loan.startDate, loan.endDate].map(formatDay)

  if (status === "pending") return `${borrowerName} is waiting for your answer.`
  if (status === "declined") return "You declined this request."
  if (status === "returned") return "This loan is closed."
  if (loan.endDate < today) {
    return `It was due back on ${lastDay}. Mark it as returned once you have it.`
  }
  return loan.startDate > today
    ? `Hand it over on ${firstDay}. Mark it as returned once you have it back.`
    : `Due back by ${lastDay}. Mark it as returned once you have it.`
}

export function describeNextStep(
  loan: Loan,
  side: LoanSide,
  today: string
): string {
  return side === "borrower"
    ? describeBorrowerStep(loan, today)
    : describeLenderStep(loan, today)
}

function describeAnswer({ status, lenderName, toolName }: Loan): string {
  if (status === "approved") return `${lenderName} approved: ${toolName}`
  if (status === "declined") return `${lenderName} declined: ${toolName}`
  return `${lenderName} got it back: ${toolName}`
}

// Compares two versions of a list, and describes what the other side did.
export function describeLoanChanges(
  previous: Loan[],
  current: Loan[],
  side: LoanSide
): string[] {
  const known = new Map(previous.map(({ id, status }) => [id, status]))

  if (side === "lender") {
    return current
      .filter(({ id, status }) => !known.has(id) && status === "pending")
      .map((loan) => `${loan.borrowerName} asks to borrow: ${loan.toolName}`)
  }
  return current
    .filter(({ id, status }) => known.has(id) && known.get(id) !== status)
    .map(describeAnswer)
}
