"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const labelVariants = cva("font-mono uppercase tracking-wider inline-flex items-center gap-1.5 transition-colors", {
  variants: {
    size: {
      sm: "text-[10px]",
      md: "text-xs",
      lg: "text-sm",
    },
    variant: {
      default: "text-hud-text-secondary",
      primary: "text-hud-text",
      accent: "text-hud-accent",
      error: "text-red-500",
      success: "text-green-500",
      warning: "text-yellow-500",
    },
    corners: {
      true: "relative",
      false: "",
    },
  },
  defaultVariants: {
    size: "md",
    variant: "default",
    corners: false,
  },
})

export interface HudLabelProps extends React.LabelHTMLAttributes<HTMLLabelElement>, VariantProps<typeof labelVariants> {
  required?: boolean
  optional?: boolean
  disabled?: boolean
}

const HudLabel = React.forwardRef<HTMLLabelElement, HudLabelProps>(
  ({ className, children, size, variant, corners, required, optional, disabled, ...props }, ref) => {
    return (
      <label
        ref={ref}
        className={cn(
          labelVariants({ size, variant, corners }),
          disabled && "opacity-50 cursor-not-allowed",
          className,
        )}
        {...props}
      >
        {/* Corner brackets for HUD aesthetic */}
        {corners && (
          <>
            <span className="absolute -left-2 top-0 text-hud-accent">⌜</span>
            <span className="absolute -right-2 top-0 text-hud-accent">⌝</span>
          </>
        )}

        {children}

        {/* Required indicator */}
        {required && (
          <span className="text-red-500 text-sm" aria-label="required">
            *
          </span>
        )}

        {/* Optional indicator */}
        {optional && (
          <span className="text-hud-text-muted text-[10px]" aria-label="optional">
            (OPTIONAL)
          </span>
        )}
      </label>
    )
  },
)
HudLabel.displayName = "HudLabel"

export { HudLabel, labelVariants }
