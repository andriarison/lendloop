import type { Loan } from "@/features/loans/loan-labels"

export type DemoStep = "find" | "ask" | "borrow" | "return"

type Step = {
  label: string
  status: Loan["status"] | null
  title: string
  text: string
}

export const STEPS: Record<DemoStep, Step> = {
  find: {
    label: "Find",
    status: null,
    title: "Theo finds a drill.",
    text: "Maya listed it with a category, a condition and a short description.",
  },
  ask: {
    label: "Ask",
    status: "pending",
    title: "Theo asks for dates.",
    text: "Nothing is lent until Maya answers.",
  },
  borrow: {
    label: "Borrow",
    status: "approved",
    title: "Maya approves.",
    text: "Those days are now held for Theo.",
  },
  return: {
    label: "Return",
    status: "returned",
    title: "The drill is back.",
    text: "Maya marks it as returned, and it is ready for the next neighbor.",
  },
}

export const DECLINED_STEP = {
  title: "Maya declines.",
  text: "Theo sees the answer, and the drill stays available.",
}

export const STEP_BY_STATUS: Record<Loan["status"], DemoStep> = {
  pending: "ask",
  declined: "ask",
  approved: "borrow",
  returned: "return",
}
