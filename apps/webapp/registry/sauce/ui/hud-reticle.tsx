"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

interface HudReticleProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: number
  animated?: boolean
  variant?: "crosshair" | "circle" | "square" | "target"
}

const HudReticle = React.forwardRef<HTMLDivElement, HudReticleProps>(
  (
    {
      className,
      size = 100,
      animated = false,
      variant = "crosshair",
      ...props
    },
    ref
  ) => {
    return (
      <div
        ref={ref}
        className={cn("relative flex items-center justify-center", className)}
        style={{ width: size, height: size }}
        {...props}
      >
        {variant === "crosshair" && (
          <>
            <div className="bg-foreground/50 absolute h-[1px] w-full" />
            <div className="bg-foreground/50 absolute h-full w-[1px]" />
            <div className="border-foreground/70 absolute h-3 w-3 rounded-full border" />
            <div
              className={cn(
                "border-foreground/50 absolute h-6 w-6 rounded-full border",
                animated && "animate-ping"
              )}
            />
          </>
        )}

        {variant === "circle" && (
          <>
            <div className="border-foreground/50 absolute h-full w-full rounded-full border" />
            <div className="border-foreground/30 absolute h-3/4 w-3/4 rounded-full border" />
            <div className="border-foreground/20 absolute h-1/2 w-1/2 rounded-full border" />
            <div className="bg-foreground absolute h-2 w-2 rounded-full" />
          </>
        )}

        {variant === "square" && (
          <>
            <div className="border-foreground/50 absolute h-full w-full border">
              <div className="border-foreground absolute top-0 left-0 h-3 w-3 border-t-2 border-l-2" />
              <div className="border-foreground absolute top-0 right-0 h-3 w-3 border-t-2 border-r-2" />
              <div className="border-foreground absolute bottom-0 left-0 h-3 w-3 border-b-2 border-l-2" />
              <div className="border-foreground absolute right-0 bottom-0 h-3 w-3 border-r-2 border-b-2" />
            </div>
            <div className="bg-foreground absolute h-2 w-2" />
          </>
        )}

        {variant === "target" && (
          <>
            <div className="border-foreground/50 absolute h-full w-full rounded-full border-2" />
            <div className="border-foreground/40 absolute h-4/5 w-4/5 rounded-full border" />
            <div className="border-foreground/30 absolute h-3/5 w-3/5 rounded-full border" />
            <div className="border-foreground/20 absolute h-2/5 w-2/5 rounded-full border" />
            <div className="bg-foreground absolute h-1/5 w-1/5 rounded-full" />
            <div className="bg-foreground/40 absolute h-[2px] w-full" />
            <div className="bg-foreground/40 absolute h-full w-[2px]" />
          </>
        )}
      </div>
    )
  }
)
HudReticle.displayName = "HudReticle"

export { HudReticle }
