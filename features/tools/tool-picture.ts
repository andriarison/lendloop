import type { ToolName } from "@/features/tool-models/tool-parts"

import type { ToolCategory } from "./tool-options"

const CATEGORY_MODELS: Record<ToolCategory, ToolName> = {
  power_tools: "drill",
  hand_tools: "hammer",
  garden: "plant",
  kitchen: "pot",
  camping: "tent",
  other: "toolbox",
}

const NAMED_MODELS: [RegExp, ToolName][] = [
  [/\bdrill\b/i, "drill"],
  [/\bsander\b/i, "sander"],
  [/\btrimmer\b/i, "trimmer"],
  [/\b(shovel|spade)\b/i, "shovel"],
  [/\b(saw|handsaw)\b/i, "saw"],
  [/\b(wrench|spanner)\b/i, "wrench"],
  [/\bhammer\b/i, "hammer"],
  [/\bladder\b/i, "ladder"],
  [/\bpasta\b/i, "pastaMachine"],
  [/\blantern\b/i, "lantern"],
  [/\btent\b/i, "tent"],
]

export function getToolPicture(name: string, category: ToolCategory) {
  const match = NAMED_MODELS.find(([pattern]) => pattern.test(name))
  return match?.[1] ?? CATEGORY_MODELS[category]
}
