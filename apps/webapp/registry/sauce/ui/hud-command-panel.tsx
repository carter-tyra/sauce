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
          "border-border bg-card hud-corner-tl hud-corner-tr hud-corner-bl hud-corner-br border",
          className
        )}
        {...props}
      >
        {title && (
          <div className="border-border bg-muted/30 border-b px-4 py-3">
            <h3 className="font-mono text-sm font-semibold tracking-wider uppercase">
              {title}
            </h3>
          </div>
        )}

        <div
          className={cn(
            "grid gap-3 p-4",
            columns === 2 && "grid-cols-1 sm:grid-cols-2",
            columns === 3 && "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
            columns === 4 && "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4"
          )}
        >
          {commands.map((command) => (
            <HudButton
              key={command.id}
              variant={command.variant === "default" ? "default" : "hud"}
              corners="all"
              disabled={command.disabled}
              onClick={() => onCommand?.(command.id)}
              className="h-auto flex-col gap-2 py-4"
            >
              {command.icon && (
                <div className="font-mono text-2xl">{command.icon}</div>
              )}
              <div className="font-mono text-xs tracking-wider uppercase">
                {command.label}
              </div>
              {command.description && (
                <div className="text-muted-foreground font-mono text-[10px] tracking-normal normal-case">
                  {command.description}
                </div>
              )}
            </HudButton>
          ))}
        </div>
      </div>
    )
  }
)
HudCommandPanel.displayName = "HudCommandPanel"

export { HudCommandPanel, type Command }
