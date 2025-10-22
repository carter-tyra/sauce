"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

export interface HudRadioProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: string
  glow?: boolean
}

const HudRadio = React.forwardRef<HTMLInputElement, HudRadioProps>(
  ({ className, label, glow = false, ...props }, ref) => {
    return (
      <label className="group flex cursor-pointer items-center gap-3">
        <div className="relative">
          <input type="radio" className="peer sr-only" ref={ref} {...props} />
          <div
            className={cn(
              "border-hud-border bg-hud-bg h-5 w-5 border-2",
              "peer-checked:border-hud-accent",
              "peer-focus-visible:border-hud-accent",
              "transition-all duration-200",
              "flex items-center justify-center",
              glow && "peer-checked:shadow-[0_0_8px_rgba(255,255,255,0.3)]",
              className
            )}
          >
            {/* Inner square for checked state */}
            <div className="bg-hud-accent h-2 w-2 opacity-0 transition-opacity peer-checked:opacity-100" />
          </div>
        </div>
        {label && (
          <span className="text-hud-text group-hover:text-hud-accent font-mono text-sm transition-colors">
            {label}
          </span>
        )}
      </label>
    )
  }
)
HudRadio.displayName = "HudRadio"

export { HudRadio }
