import type { ReactNode } from "react"

import { ToolCard } from "./tool-card"
import type { Tool } from "./tool-options"

type ToolGridProps = {
  tools: Tool[]
  renderActions: (tool: Tool) => ReactNode
}

export function ToolGrid({ tools, renderActions }: ToolGridProps) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {tools.map((tool) => (
        <li key={tool.id}>
          <ToolCard tool={tool} actions={renderActions(tool)} />
        </li>
      ))}
    </ul>
  )
}
