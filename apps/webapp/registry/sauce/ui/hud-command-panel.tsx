"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { HudButton } from "./hud-button"

interface Command {
  id: string
  label: string
  description?: string
  icon?: React.ReactNode
  disabled?: boolean
  variant?: "default" | "destructive" | "warning"
}

interface HudCommandPanelProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string
  commands: Command[]
  onCommand?: (commandId: string) => void
  columns?: 2 | 3 | 4
}

const HudCommandPanel = React.forwardRef<HTMLDivElement, HudCommandPanelProps>(
  ({ className, title, commands, onCommand, columns = 3, ...props }, ref) => {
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
          <div className="border-b border-border px-4 py-3 bg-muted/30">
            <h3 className="font-mono text-sm font-semibold uppercase tracking-wider">{title}</h3>
          </div>
        )}

        <div
          className={cn(
            "grid gap-3 p-4",
            columns === 2 && "grid-cols-1 sm:grid-cols-2",
            columns === 3 && "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
            columns === 4 && "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4",
          )}
        >
          {commands.map((command) => (
            <HudButton
              key={command.id}
              variant={command.variant === "default" ? "default" : "hud"}
              corners="all"
              disabled={command.disabled}
              onClick={() => onCommand?.(command.id)}
              className="h-auto py-4 flex-col gap-2"
            >
              {command.icon && <div className="text-2xl font-mono">{command.icon}</div>}
              <div className="text-xs font-mono uppercase tracking-wider">{command.label}</div>
              {command.description && (
                <div className="text-[10px] text-muted-foreground normal-case font-mono tracking-normal">
                  {command.description}
                </div>
              )}
            </HudButton>
          ))}
        </div>
      </div>
    )
  },
)
HudCommandPanel.displayName = "HudCommandPanel"

export { HudCommandPanel, type Command }
