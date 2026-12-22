import { cn } from "cn"
import type { ReactNode } from "react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"

import styles from "./landing.module.css"

type DemoPaneProps = { name: string; role: string; children: ReactNode }

export function DemoPane({ name, role, children }: DemoPaneProps) {
  return (
    <div
      role="group"
      aria-label={`${name}, ${role}`}
      className={cn(
        styles.flipIn,
        "flex flex-col gap-4 rounded-3xl bg-background p-4 sm:p-5 md:min-h-80"
      )}
    >
      <div className="flex items-center gap-3">
        <Avatar aria-hidden>
          <AvatarFallback>{name.charAt(0)}</AvatarFallback>
        </Avatar>
        <p className="font-medium">
          {name} <span className="text-muted-foreground">{role}</span>
        </p>
      </div>
      {children}
    </div>
  )
}
