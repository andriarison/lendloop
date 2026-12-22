import { SignInPrompt } from "@/features/auth/sign-in-prompt"

export function Closing() {
  return (
    <section
      aria-labelledby="closing"
      className="flex flex-col items-start gap-6 border-t pt-16"
    >
      <h2
        id="closing"
        className="max-w-2xl text-4xl font-semibold tracking-tight text-balance"
      >
        Lend the ladder you use twice a year.
      </h2>
      <SignInPrompt />
    </section>
  )
}
