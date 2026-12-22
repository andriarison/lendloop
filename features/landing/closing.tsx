import { SignInPrompt } from "@/features/auth/sign-in-prompt"
import { ToolModel } from "@/features/tool-models/tool-model"

import { LADDER_TURN } from "./constants"
import { Pegboard } from "./pegboard"

export function Closing() {
  return (
    <section aria-labelledby="closing" className="border-t p-4 sm:p-8">
      <Pegboard className="relative flex flex-col items-center gap-12 overflow-clip px-4 pt-16 sm:gap-16 sm:pt-28">
        <div className="flex max-w-2xl flex-col items-center gap-8 rounded-4xl bg-background px-6 py-12 text-center sm:px-16 sm:py-16">
          <h2
            id="closing"
            className="text-4xl font-semibold tracking-tight sm:text-5xl"
          >
            <span className="block text-balance">You own a ladder.</span>{" "}
            <span className="block text-balance text-muted-foreground">
              A neighbor could use it.
            </span>
          </h2>
          <SignInPrompt />
        </div>
        <ToolModel
          tool="ladder"
          accent="amber"
          turn={LADDER_TURN}
          followsScroll
          className="absolute top-10 -right-20 hidden size-112 xl:block"
        />
        <p
          aria-hidden
          className="-mb-[0.14em] text-[clamp(4rem,19vw,15rem)] leading-none font-semibold tracking-tighter text-primary-foreground/25 select-none"
        >
          LendLoop
        </p>
      </Pegboard>
    </section>
  )
}
