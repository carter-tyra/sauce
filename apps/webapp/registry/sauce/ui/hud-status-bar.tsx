"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

interface StatusItem {
  label: string
  value: string | number
  status?: "normal" | "warning" | "critical" | "success"
  icon?: React.ReactNode
}

interface HudStatusBarProps extends React.HTMLAttributes<HTMLDivElement> {
  items: StatusItem[]
  position?: "top" | "bottom"
}

const HudStatusBar = React.forwardRef<HTMLDivElement, HudStatusBarProps>(
  ({ className, items, position = "bottom", ...props }, ref) => {
    const getStatusColor = (status?: StatusItem["status"]) => {
      switch (status) {
        case "warning":
          return "text-warning"
        case "critical":
          return "text-destructive animate-pulse"
        case "success":
          return "text-success"
        default:
          return "text-foreground"
      }
    }

    return (
      <div
        ref={ref}
        className={cn(
          "border-border bg-background/95 flex items-center justify-between gap-4 border-y px-4 py-2 font-mono text-xs backdrop-blur-sm",
          position === "top" && "border-t-0",
          position === "bottom" && "border-b-0",
          className
        )}
        {...props}
      >
        {items.map((item, i) => (
          <div key={i} className="flex items-center gap-2">
            {item.icon && (
              <div className="text-muted-foreground">{item.icon}</div>
            )}
            <span className="text-muted-foreground tracking-wider uppercase">
              {item.label}:
            </span>
            <span className={cn("font-semibold", getStatusColor(item.status))}>
              {item.value}
            </span>
          </div>
        ))}
      </div>
    )
  }
)
HudStatusBar.displayName = "HudStatusBar"

export { HudStatusBar, type StatusItem }
