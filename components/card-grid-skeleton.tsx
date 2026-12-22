import { Skeleton } from "@/components/ui/skeleton"

const PLACEHOLDERS = ["first", "second", "third"]

export function CardGridSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading"
      className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
    >
      {PLACEHOLDERS.map((placeholder) => (
        <Skeleton key={placeholder} className="h-40" />
      ))}
    </div>
  )
}
