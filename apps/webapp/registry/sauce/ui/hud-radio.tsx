"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

export interface HudRadioProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: string
  glow?: boolean
}

const HudRadio = React.forwardRef<HTMLInputElement, HudRadioProps>(
  ({ className, label, glow = false, ...props }, ref) => {
    return (
      <label className="flex items-center gap-3 cursor-pointer group">
        <div className="relative">
          <input type="radio" className="sr-only peer" ref={ref} {...props} />
          <div
            className={cn(
              "w-5 h-5 border-2 border-hud-border bg-hud-bg",
              "peer-checked:border-hud-accent",
              "peer-focus-visible:border-hud-accent",
              "transition-all duration-200",
              "flex items-center justify-center",
              glow && "peer-checked:shadow-[0_0_8px_rgba(255,255,255,0.3)]",
              className,
            )}
          >
            {/* Inner square for checked state */}
            <div className="w-2 h-2 bg-hud-accent opacity-0 peer-checked:opacity-100 transition-opacity" />
          </div>
        </div>
        {label && (
          <span className="text-sm font-mono text-hud-text group-hover:text-hud-accent transition-colors">{label}</span>
        )}
      </label>
    )
  },
)
HudRadio.displayName = "HudRadio"

export { HudRadio }
