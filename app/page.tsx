import { SignInPrompt } from "@/features/auth/sign-in-prompt"
import { PublicToolList } from "@/features/tools/public-tool-list"

export default function HomePage() {
  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-12 px-4 py-12 sm:py-20">
      <section className="flex flex-col items-start gap-6">
        <h1 className="max-w-2xl text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
          Borrow what you need. Lend what you don’t.
        </h1>
        <p className="max-w-prose text-lg text-pretty text-muted-foreground">
          LendLoop is a shared tool shed for your neighborhood. Find a drill for
          the afternoon, or put yours to work between projects.
        </p>
        <SignInPrompt />
      </section>
      <PublicToolList />
    </main>
  )
}
