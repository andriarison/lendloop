import { PublicToolList } from "@/features/tools/public-tool-list"

export function AvailableTools() {
  return (
    <div className="[&_h2]:scroll-mt-8 [&_h2]:text-3xl [&_h2]:tracking-tight [&>section]:gap-8">
      <PublicToolList />
    </div>
  )
}
