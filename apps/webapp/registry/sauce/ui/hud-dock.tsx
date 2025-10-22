"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

export interface HudDockProps extends React.HTMLAttributes<HTMLDivElement> {
  items?: {
    label: string
    icon: React.ReactNode
    onClick?: () => void
    active?: boolean
  }[]
  position?: "bottom" | "left" | "right"
  corners?: boolean
  glow?: boolean
}

const HudDock = React.forwardRef<HTMLDivElement, HudDockProps>(
  (
    {
      className,
      items = [],
      position = "bottom",
      corners = true,
      glow = false,
      ...props
    },
    ref
  ) => {
    const isHorizontal = position === "bottom"

    return (
      <div
        ref={ref}
        className={cn(
          "border-hud-border bg-hud-bg/95 fixed z-50 border-2 backdrop-blur-sm",
          isHorizontal
            ? "bottom-4 left-1/2 -translate-x-1/2"
            : position === "left"
              ? "top-1/2 left-4 -translate-y-1/2"
              : "top-1/2 right-4 -translate-y-1/2",
          corners && "hud-corners",
          className
        )}
        {...props}
      >
        <div
          className={cn(
            "flex gap-1 p-2",
            isHorizontal ? "flex-row" : "flex-col"
          )}
        >
          {items.map((item, index) => (
            <button
              key={index}
              onClick={item.onClick}
              className={cn(
                "flex h-12 w-12 items-center justify-center",
                "border-2 transition-all duration-200",
                item.active
                  ? "border-hud-accent text-hud-accent bg-hud-accent/5"
                  : "text-hud-text-secondary hover:text-hud-text hover:border-hud-border border-transparent",
                glow && item.active && "shadow-[0_0_10px_rgba(255,255,255,0.2)]"
              )}
              title={item.label}
            >
              {item.icon}
            </button>
          ))}
        </div>
      </div>
    )
  }
)
HudDock.displayName = "HudDock"

export { HudDock }
