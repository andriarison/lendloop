"use client"

import { useConvexAuth, useQuery } from "convex/react"

import { api } from "@/convex/_generated/api"

export function useCurrentUser() {
  const { isAuthenticated } = useConvexAuth()
  return useQuery(api.users.current, isAuthenticated ? {} : "skip")
}
