"use client"

import { useQuery } from "convex/react"
import { useRouter } from "next/navigation"
import { useEffect, useRef } from "react"

import { toast } from "@/components/ui/toast"
import { api } from "@/convex/_generated/api"

import type { Loan } from "./loan-labels"
import { describeLoanChanges, type LoanSide } from "./loan-messages"

function useLoanAlerts(
  loans: Loan[] | undefined,
  side: LoanSide,
  href: string
) {
  const previousRef = useRef<Loan[]>(undefined)
  const router = useRouter()

  useEffect(() => {
    if (!loans) return
    const previous = previousRef.current
    previousRef.current = loans
    if (!previous) return

    for (const title of describeLoanChanges(previous, loans, side)) {
      toast.add({
        title,
        type: "info",
        actionProps: { children: "View", onClick: () => router.push(href) },
      })
    }
  }, [loans, side, href, router])
}

export function LoanAlerts() {
  useLoanAlerts(useQuery(api.loans.listMine), "borrower", "/requests")
  useLoanAlerts(useQuery(api.loans.listIncoming), "lender", "/incoming")
  return null
}
