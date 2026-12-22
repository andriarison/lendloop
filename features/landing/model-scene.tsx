"use client"

import { cn } from "cn"
import type { ComponentProps, ReactNode } from "react"

import { ToolModel } from "@/features/tool-models/tool-model"

import styles from "./scroll.module.css"

type ModelSceneProps = Omit<ComponentProps<typeof ToolModel>, "className"> & {
  className?: string
  children: ReactNode
}

// A 3D object that stands behind the top edge of a panel.
export function ModelScene({ className, children, ...model }: ModelSceneProps) {
  return (
    <div className={cn("flex flex-col items-center", className)}>
      <ToolModel {...model} className="size-52" />
      <div
        className={cn(
          styles.rise,
          "relative -mt-6 w-full rounded-4xl shadow-xl shadow-black/5"
        )}
      >
        {children}
      </div>
    </div>
  )
}
