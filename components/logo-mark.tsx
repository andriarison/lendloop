import type { ComponentProps } from "react"

const SQUARE =
  "M24 24H84V160A12 12 0 0 0 96 172H156V232H88A64 64 0 0 1 24 168ZM41 54A13 13 0 1 0 67 54A13 13 0 1 0 41 54Z"

// One L-square and its twin turned half a circle: lender and borrower.
export function LogoMark(props: ComponentProps<"svg">) {
  return (
    <svg viewBox="24 24 208 208" fillRule="evenodd" aria-hidden {...props}>
      <path className="fill-brand" d={SQUARE} />
      <path fill="currentColor" d={SQUARE} transform="rotate(180 128 128)" />
    </svg>
  )
}
