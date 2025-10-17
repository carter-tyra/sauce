"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

export interface HudInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  corners?: boolean
  glow?: boolean
  scanline?: boolean
}

const HudInput = React.forwardRef<HTMLInputElement, HudInputProps>(
  ({ className, label, error, corners = true, glow = false, scanline = false, type, ...props }, ref) => {
    return (
      <div className="space-y-2">
        {label && <label className="text-xs font-mono text-hud-text-secondary uppercase tracking-wider">{label}</label>}
        <div className="relative">
          <input
            type={type}
            className={cn(
              "flex h-8 w-full border border-hud-border bg-hud-bg px-3 py-2 text-sm font-mono",
              "text-hud-text placeholder:text-hud-text-muted",
              "focus-visible:outline-none focus-visible:border-hud-accent",
              "disabled:cursor-not-allowed disabled:opacity-50",
              "transition-colors duration-200",
              corners && "hud-corners",
              glow && "focus-visible:shadow-[0_0_10px_rgba(255,255,255,0.3)]",
              scanline && "hud-scanline",
              error && "border-red-500",
              className,
            )}
            ref={ref}
            {...props}
          />
        </div>
        {error && <p className="text-xs font-mono text-red-500">{error}</p>}
      </div>
    )
  },
)
HudInput.displayName = "HudInput"

export { HudInput }
