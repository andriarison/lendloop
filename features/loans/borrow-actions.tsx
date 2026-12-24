"use client"

import Link from "next/link"

import { Button } from "@/components/ui/button"

import { type RequestedTool, RequestLoanButton } from "./request-loan-button"

type BorrowActionsProps = {
  tool: RequestedTool & { myLoanStatus: "pending" | "approved" | null }
}

export function BorrowActions({ tool }: BorrowActionsProps) {
  if (!tool.myLoanStatus) {
    return <RequestLoanButton tool={tool}>Request to borrow</RequestLoanButton>
  }

  const label = tool.myLoanStatus === "pending" ? "View request" : "View loan"
  return (
    <>
      <Button
        nativeButton={false}
        aria-label={`${label}: ${tool.name}`}
        render={<Link href="/requests" />}
      >
        {label}
      </Button>
      <RequestLoanButton tool={tool} variant="outline">
        Other dates
      </RequestLoanButton>
    </>
  )
}
