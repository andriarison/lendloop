import { ErrorBoundary } from "@/components/error-state"
import { PublicToolList } from "@/features/tools/public-tool-list"

import { LandingSection } from "./landing-section"

export function AvailableTools() {
  return (
    <LandingSection>
      <div className="[&_h2]:scroll-mt-16 [&_h2]:text-center [&_h2]:text-4xl [&_h2]:tracking-tight sm:[&_h2]:text-5xl [&>section]:gap-12">
        <ErrorBoundary title="Unable to load the tools">
          <PublicToolList />
        </ErrorBoundary>
      </div>
    </LandingSection>
  )
}
