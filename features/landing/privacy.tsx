"use client"

import { CheckIcon, MinusIcon } from "@phosphor-icons/react"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

import { LandingSection } from "./landing-section"

const AUDIENCES = ["Visitors", "Neighbors", "Loan parties"]

const DETAILS = [
  { name: "Tool name and category", visibility: [true, true, true] },
  { name: "Condition and description", visibility: [false, true, true] },
  { name: "Lender’s name", visibility: [false, true, true] },
  { name: "Booked dates", visibility: [false, true, true] },
  { name: "Borrower’s name", visibility: [false, false, true] },
  { name: "Email addresses", visibility: [false, false, false] },
]

function Visibility({ isVisible }: { isVisible: boolean }) {
  const VisibilityIcon = isVisible ? CheckIcon : MinusIcon
  return (
    <>
      <VisibilityIcon
        aria-hidden
        className={isVisible ? "size-5" : "size-5 text-muted-foreground"}
      />
      <span className="sr-only">{isVisible ? "Visible" : "Hidden"}</span>
    </>
  )
}

export function Privacy() {
  return (
    <LandingSection
      id="privacy"
      title="Who sees what"
      description="Visitors see which tools are available, not who owns them. Email addresses are used for notices and never shown in the app."
    >
      <div className="flex flex-col gap-4">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead scope="col" className="pl-0">
                Detail
              </TableHead>
              {AUDIENCES.map((audience) => (
                <TableHead
                  key={audience}
                  scope="col"
                  className="px-1 whitespace-normal sm:px-2"
                >
                  {audience}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {DETAILS.map(({ name, visibility }) => (
              <TableRow key={name}>
                <TableHead
                  scope="row"
                  className="h-auto py-2.5 pl-0 whitespace-normal"
                >
                  {name}
                </TableHead>
                {visibility.map((isVisible, index) => (
                  <TableCell key={AUDIENCES[index]} className="px-1 sm:px-2">
                    <Visibility isVisible={isVisible} />
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <p className="text-sm text-pretty text-muted-foreground">
          Neighbors are signed in. Loan parties are the lender and the borrower
          of one loan. Admins can also view every loan, with both names.
        </p>
      </div>
    </LandingSection>
  )
}
