"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

interface HudReticleProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: number
  animated?: boolean
  variant?: "crosshair" | "circle" | "square" | "target"
}

const HudReticle = React.forwardRef<HTMLDivElement, HudReticleProps>(
  ({ className, size = 100, animated = false, variant = "crosshair", ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn("relative flex items-center justify-center", className)}
        style={{ width: size, height: size }}
        {...props}
      >
        {variant === "crosshair" && (
          <>
            <div className="absolute w-full h-[1px] bg-foreground/50" />
            <div className="absolute h-full w-[1px] bg-foreground/50" />
            <div className="absolute w-3 h-3 border border-foreground/70 rounded-full" />
            <div
              className={cn("absolute w-6 h-6 border border-foreground/50 rounded-full", animated && "animate-ping")}
            />
          </>
        )}

        {variant === "circle" && (
          <>
            <div className="absolute w-full h-full border border-foreground/50 rounded-full" />
            <div className="absolute w-3/4 h-3/4 border border-foreground/30 rounded-full" />
            <div className="absolute w-1/2 h-1/2 border border-foreground/20 rounded-full" />
            <div className="absolute w-2 h-2 bg-foreground rounded-full" />
          </>
        )}

        {variant === "square" && (
          <>
            <div className="absolute w-full h-full border border-foreground/50">
              <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-foreground" />
              <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-foreground" />
              <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-foreground" />
              <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-foreground" />
            </div>
            <div className="absolute w-2 h-2 bg-foreground" />
          </>
        )}

        {variant === "target" && (
          <>
            <div className="absolute w-full h-full border-2 border-foreground/50 rounded-full" />
            <div className="absolute w-4/5 h-4/5 border border-foreground/40 rounded-full" />
            <div className="absolute w-3/5 h-3/5 border border-foreground/30 rounded-full" />
            <div className="absolute w-2/5 h-2/5 border border-foreground/20 rounded-full" />
            <div className="absolute w-1/5 h-1/5 bg-foreground rounded-full" />
            <div className="absolute w-full h-[2px] bg-foreground/40" />
            <div className="absolute h-full w-[2px] bg-foreground/40" />
          </>
        )}
      </div>
    )
  },
)
HudReticle.displayName = "HudReticle"

export { HudReticle }
