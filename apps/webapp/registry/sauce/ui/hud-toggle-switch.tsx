"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

export interface HudToggleSwitchProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: string
  description?: string
  variant?: "default" | "accent"
}

export const HudToggleSwitch = React.forwardRef<
  HTMLInputElement,
  HudToggleSwitchProps
>(({ className, label, description, variant = "default", ...props }, ref) => {
  const id = React.useId()

  return (
    <div className={cn("flex items-center justify-between gap-4", className)}>
      {(label || description) && (
        <div className="flex-1">
          {label && (
            <label
              htmlFor={id}
              className="cursor-pointer text-xs font-bold tracking-wider uppercase"
            >
              {label}
            </label>
          )}
          {description && (
            <div className="text-foreground/60 mt-1 text-xs">{description}</div>
          )}
        </div>
      )}
      <label className="relative inline-block h-6 w-12 cursor-pointer">
        <input
          ref={ref}
          id={id}
          type="checkbox"
          className="peer h-0 w-0 opacity-0"
          {...props}
        />
        <span
          className={cn(
            "border-foreground/20 before:border-foreground/40 before:bg-foreground/20 absolute inset-0 border transition-colors before:absolute before:bottom-1 before:left-1 before:h-4 before:w-4 before:border before:transition-transform before:content-[''] peer-checked:before:translate-x-6",
            variant === "accent" &&
              "peer-checked:border-foreground/60 peer-checked:bg-foreground/10"
          )}
        />
      </label>
    </div>
  )
})

HudToggleSwitch.displayName = "HudToggleSwitch"
