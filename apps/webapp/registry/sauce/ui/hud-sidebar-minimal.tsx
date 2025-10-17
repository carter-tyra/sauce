"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { motion } from "motion/react"

export interface NavItem {
  id: string
  label: string
  icon?: React.ElementType
  href?: string
  active?: boolean
  badge?: number
  onClick?: () => void
}

interface HudSidebarMinimalProps {
  items: NavItem[]
  width?: number
  showIcons?: boolean
  highlightActive?: boolean
  dividers?: boolean
  onNavigate?: (item: NavItem) => void
  corners?: boolean
  glow?: "none" | "subtle" | "medium" | "strong"
  className?: string
}

const glowClasses = {
  none: "",
  subtle: "shadow-[0_0_10px_rgba(255,255,255,0.1)]",
  medium: "shadow-[0_0_20px_rgba(255,255,255,0.2)]",
  strong: "shadow-[0_0_30px_rgba(255,255,255,0.3)]",
}

export function HudSidebarMinimal({
  items,
  width = 240,
  showIcons = true,
  highlightActive = true,
  dividers = false,
  onNavigate,
  corners = false,
  glow = "none",
  className,
}: HudSidebarMinimalProps) {
  const handleItemClick = (item: NavItem) => {
    item.onClick?.()
    onNavigate?.(item)
  }

  return (
    <div
      className={cn("relative h-full bg-hud-background border-r border-hud-border", glowClasses[glow], className)}
      style={{ width }}
    >
      {/* Corner Brackets */}
      {corners && (
        <>
          <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-hud-accent" />
          <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-hud-accent" />
          <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-hud-accent" />
          <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-hud-accent" />
        </>
      )}

      {/* Navigation Items */}
      <nav className="p-2">
        <ul className="space-y-1">
          {items.map((item, index) => {
            const Icon = item.icon
            const isActive = item.active

            return (
              <React.Fragment key={item.id}>
                <li>
                  <button
                    onClick={() => handleItemClick(item)}
                    className={cn(
                      "relative w-full flex items-center gap-3 px-3 py-2 text-sm font-mono rounded transition-colors group",
                      "focus:outline-none focus:ring-1 focus:ring-hud-accent",
                      isActive && highlightActive
                        ? "bg-hud-background-secondary text-hud-accent"
                        : "text-hud-text hover:bg-hud-background-secondary/50 hover:text-hud-accent",
                    )}
                  >
                    {/* Active Indicator */}
                    {isActive && highlightActive && (
                      <motion.div
                        layoutId="activeItem"
                        className="absolute left-0 top-0 bottom-0 w-0.5 bg-hud-accent"
                        transition={{ type: "spring", stiffness: 500, damping: 30 }}
                      />
                    )}

                    {/* Icon */}
                    {showIcons && typeof Icon === "function" && <Icon className="w-4 h-4 flex-shrink-0" />}

                    {/* Label */}
                    <span className="flex-1 text-left truncate">{item.label}</span>

                    {/* Badge */}
                    {item.badge !== undefined && item.badge > 0 && (
                      <span className="px-1.5 py-0.5 bg-hud-accent text-hud-background text-[10px] font-mono rounded">
                        {item.badge > 99 ? "99+" : item.badge}
                      </span>
                    )}
                  </button>
                </li>

                {/* Divider */}
                {dividers && index < items.length - 1 && (
                  <li>
                    <div className="h-px bg-hud-border my-1" />
                  </li>
                )}
              </React.Fragment>
            )
          })}
        </ul>
      </nav>
    </div>
  )
}
