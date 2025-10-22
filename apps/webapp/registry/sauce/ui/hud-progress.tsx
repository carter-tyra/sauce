"use client"

import * as React from "react"
import * as ProgressPrimitive from "@radix-ui/react-progress"

import { cn } from "@/lib/utils"

interface HudProgressProps
  extends React.ComponentPropsWithoutRef<typeof ProgressPrimitive.Root> {
  showValue?: boolean
  showLabel?: boolean
  label?: string
  variant?: "default" | "striped" | "glow"
}

const HudProgress = React.forwardRef<
  React.ElementRef<typeof ProgressPrimitive.Root>,
  HudProgressProps
>(
  (
    {
      className,
      value = 0,
      showValue = false,
      showLabel = false,
      label,
      variant = "default",
      ...props
    },
    ref
  ) => (
    <div className="w-full space-y-2">
      {(showLabel || showValue) && (
        <div className="flex items-center justify-between font-mono text-xs tracking-wider uppercase">
          {showLabel && label && (
            <span className="text-muted-foreground">{label}</span>
          )}
          {showValue && <span className="text-foreground">{value}%</span>}
        </div>
      )}
      <ProgressPrimitive.Root
        ref={ref}
        className={cn(
          "border-border bg-background relative h-2 w-full overflow-hidden border",
          className
        )}
        {...props}
      >
        <ProgressPrimitive.Indicator
          className={cn(
            "bg-foreground h-full w-full flex-1 transition-all",
            variant === "striped" &&
              "bg-[linear-gradient(45deg,rgba(0,0,0,0.1)_25%,transparent_25%,transparent_50%,rgba(0,0,0,0.1)_50%,rgba(0,0,0,0.1)_75%,transparent_75%,transparent)] bg-[length:1rem_1rem]",
            variant === "glow" && "shadow-[0_0_10px_rgba(255,255,255,0.5)]"
          )}
          style={{ transform: `translateX(-${100 - (value || 0)}%)` }}
        />
      </ProgressPrimitive.Root>
    </div>
  )
)
HudProgress.displayName = "HudProgress"

export { HudProgress }
