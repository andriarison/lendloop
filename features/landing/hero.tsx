import Link from "next/link"

import { Button } from "@/components/ui/button"
import { SignInPrompt } from "@/features/auth/sign-in-prompt"

import { HeroVisual } from "./hero-visual"

export function Hero() {
  return (
    <section className="flex flex-col gap-10 lg:gap-14">
      <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl lg:text-7xl">
        <span className="block text-balance">Borrow what you need.</span>{" "}
        <span className="block text-balance">Lend what you don’t.</span>
      </h1>
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="flex flex-col items-start gap-6">
          <p className="text-lg text-pretty text-muted-foreground sm:text-xl">
            LendLoop is a shared tool shed for your neighborhood. Find a drill
            for the afternoon, or put yours to work between projects.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <SignInPrompt />
            <Button
              size="lg"
              variant="outline"
              nativeButton={false}
              render={<Link href="#available-tools" />}
            >
              See available tools
            </Button>
          </div>
        </div>
        <HeroVisual />
      </div>
    </section>
  )
}
