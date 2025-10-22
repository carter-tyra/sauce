"use client"

import * as React from "react"
import Link from "next/link"

import { cn } from "@/lib/utils"

export interface HudNavbarProps extends React.HTMLAttributes<HTMLElement> {
  logo?: React.ReactNode
  items?: { label: string; href: string; active?: boolean }[]
  actions?: React.ReactNode
  corners?: boolean
  glow?: boolean
}

const HudNavbar = React.forwardRef<HTMLElement, HudNavbarProps>(
  (
    {
      className,
      logo,
      items = [],
      actions,
      corners = true,
      glow = false,
      ...props
    },
    ref
  ) => {
    return (
      <nav
        ref={ref}
        className={cn(
          "border-hud-border bg-hud-bg/95 w-full border-b-2 backdrop-blur-sm",
          "relative z-50",
          corners && "hud-corners-top",
          className
        )}
        {...props}
      >
        <div className="container mx-auto px-4">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            {logo && <div className="flex-shrink-0">{logo}</div>}

            {/* Navigation Items */}
            <div className="flex items-center gap-1">
              {items.map((item, index) => (
                <Link
                  key={index}
                  href={item.href}
                  className={cn(
                    "px-4 py-2 font-mono text-sm tracking-wider uppercase",
                    "border-2 border-transparent transition-all duration-200",
                    item.active
                      ? "text-hud-accent border-hud-accent"
                      : "text-hud-text-secondary hover:text-hud-text hover:border-hud-border",
                    glow &&
                      item.active &&
                      "shadow-[0_0_10px_rgba(255,255,255,0.2)]"
                  )}
                >
                  {item.label}
                </Link>
              ))}
            </div>

            {/* Actions */}
            {actions && (
              <div className="flex items-center gap-2">{actions}</div>
            )}
          </div>
        </div>
      </nav>
    )
  }
)
HudNavbar.displayName = "HudNavbar"

export { HudNavbar }
