import type { Metadata } from "next"

import { ToolBrowser } from "@/features/tools/tool-browser"

export const metadata: Metadata = { title: "Browse tools" }

export default function ToolsPage() {
  return <ToolBrowser />
}
