"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

interface DataField {
  label: string
  value: string | number
  unit?: string
  status?: "normal" | "warning" | "critical" | "success"
}

interface HudDataPanelProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string
  fields: DataField[]
  columns?: 1 | 2 | 3
  compact?: boolean
}

const HudDataPanel = React.forwardRef<HTMLDivElement, HudDataPanelProps>(
  ({ className, title, fields, columns = 2, compact = false, ...props }, ref) => {
    const getStatusColor = (status?: DataField["status"]) => {
      switch (status) {
        case "warning":
          return "text-warning"
        case "critical":
          return "text-destructive"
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
          "border border-border bg-card hud-corner-tl hud-corner-tr hud-corner-bl hud-corner-br",
          className,
        )}
        {...props}
      >
        {title && (
          <div className="border-b border-border px-4 py-2 bg-muted/30">
            <h3 className="font-mono text-sm font-semibold uppercase tracking-wider">{title}</h3>
          </div>
        )}

        <div
          className={cn(
            "grid gap-4 p-4",
            columns === 1 && "grid-cols-1",
            columns === 2 && "grid-cols-1 sm:grid-cols-2",
            columns === 3 && "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
          )}
        >
          {fields.map((field, i) => (
            <div key={i} className={cn("space-y-1", compact && "space-y-0")}>
              <div className="text-xs font-mono uppercase tracking-wider text-muted-foreground">{field.label}</div>
              <div className={cn("text-lg font-mono font-bold", getStatusColor(field.status))}>
                {field.value}
                {field.unit && <span className="text-sm text-muted-foreground ml-1">{field.unit}</span>}
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  },
)
HudDataPanel.displayName = "HudDataPanel"

export { HudDataPanel, type DataField }
