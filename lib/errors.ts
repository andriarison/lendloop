import { ConvexError } from "convex/values"

const FALLBACK_MESSAGE =
  "Unable to save. Check your connection, then try again."

export function getErrorMessage(error: unknown): string {
  if (!(error instanceof ConvexError)) return FALLBACK_MESSAGE
  const { message } = error.data as { message?: unknown }
  return typeof message === "string" ? message : FALLBACK_MESSAGE
}
