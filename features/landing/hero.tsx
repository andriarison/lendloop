import Link from "next/link"

import { Button } from "@/components/ui/button"
import { SignInPrompt } from "@/features/auth/sign-in-prompt"
import { ToolModel } from "@/features/tool-models/tool-model"

import { HERO_TURN } from "./constants"
import { LoanDemo } from "./loan-demo"

export function Hero() {
  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-16 px-4 pt-16 pb-20 sm:gap-24 sm:pt-28 sm:pb-32">
      <div className="relative flex flex-col items-center gap-6 text-center sm:gap-8">
        <ToolModel
          tool="drill"
          turn={HERO_TURN.drill}
          followsScroll
          className="absolute -bottom-6 -left-4 hidden size-56 lg:block"
        />
        <ToolModel
          tool="toolbox"
          turn={HERO_TURN.toolbox}
          followsScroll
          className="absolute -right-4 -bottom-6 hidden size-56 lg:block"
        />
        <h1 className="text-[2.5rem] leading-none font-semibold tracking-tight sm:text-7xl">
          <span className="block text-balance">Borrow what you need.</span>{" "}
          <span className="block text-balance text-muted-foreground">
            Lend what you don’t.
          </span>
        </h1>
        <p className="max-w-xl text-lg text-pretty text-muted-foreground sm:text-xl">
          LendLoop is a shared tool shed for your neighborhood. Find a drill for
          the afternoon, or put yours to work between projects.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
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
      <LoanDemo />
    </div>
  )
}
