"use client"

import Link from "next/link"

import { Button } from "@/components/ui/button"
import type { Tool } from "@/features/tools/tool-options"

import { RequestLoanButton } from "./request-loan-button"

export function BorrowActions({ tool }: { tool: Tool }) {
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
