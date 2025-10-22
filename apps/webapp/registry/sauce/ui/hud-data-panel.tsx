"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

interface HudDataPanelDataField {
  label: string
  value: string | number
  unit?: string
  status?: "normal" | "warning" | "critical" | "success"
}

interface HudDataPanelProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string
  fields: HudDataPanelDataField[]
  columns?: 1 | 2 | 3
  compact?: boolean
}

const HudDataPanel = React.forwardRef<HTMLDivElement, HudDataPanelProps>(
  (
    { className, title, fields, columns = 2, compact = false, ...props },
    ref
  ) => {
    const getStatusColor = (status?: HudDataPanelDataField["status"]) => {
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
          "border-border bg-card hud-corner-tl hud-corner-tr hud-corner-bl hud-corner-br border",
          className
        )}
        {...props}
      >
        {title && (
          <div className="border-border bg-muted/30 border-b px-4 py-2">
            <h3 className="font-mono text-sm font-semibold tracking-wider uppercase">
              {title}
            </h3>
          </div>
        )}

        <div
          className={cn(
            "grid gap-4 p-4",
            columns === 1 && "grid-cols-1",
            columns === 2 && "grid-cols-1 sm:grid-cols-2",
            columns === 3 && "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
          )}
        >
          {fields.map((field, i) => (
            <div key={i} className={cn("space-y-1", compact && "space-y-0")}>
              <div className="text-muted-foreground font-mono text-xs tracking-wider uppercase">
                {field.label}
              </div>
              <div
                className={cn(
                  "font-mono text-lg font-bold",
                  getStatusColor(field.status)
                )}
              >
                {field.value}
                {field.unit && (
                  <span className="text-muted-foreground ml-1 text-sm">
                    {field.unit}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }
)
HudDataPanel.displayName = "HudDataPanel"

export { HudDataPanel, type HudDataPanelDataField }
