"use client"

import * as React from "react"
import { motion } from "motion/react"

import { cn } from "@/lib/utils"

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
      className={cn(
        "bg-hud-background border-hud-border relative h-full border-r",
        glowClasses[glow],
        className
      )}
      style={{ width }}
    >
      {/* Corner Brackets */}
      {corners && (
        <>
          <div className="border-hud-accent absolute top-0 left-0 h-3 w-3 border-t border-l" />
          <div className="border-hud-accent absolute top-0 right-0 h-3 w-3 border-t border-r" />
          <div className="border-hud-accent absolute bottom-0 left-0 h-3 w-3 border-b border-l" />
          <div className="border-hud-accent absolute right-0 bottom-0 h-3 w-3 border-r border-b" />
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
                      "group relative flex w-full items-center gap-3 rounded px-3 py-2 font-mono text-sm transition-colors",
                      "focus:ring-hud-accent focus:ring-1 focus:outline-none",
                      isActive && highlightActive
                        ? "bg-hud-background-secondary text-hud-accent"
                        : "text-hud-text hover:bg-hud-background-secondary/50 hover:text-hud-accent"
                    )}
                  >
                    {/* Active Indicator */}
                    {isActive && highlightActive && (
                      <motion.div
                        layoutId="activeItem"
                        className="bg-hud-accent absolute top-0 bottom-0 left-0 w-0.5"
                        transition={{
                          type: "spring",
                          stiffness: 500,
                          damping: 30,
                        }}
                      />
                    )}

                    {/* Icon */}
                    {showIcons && typeof Icon === "function" && (
                      <Icon className="h-4 w-4 flex-shrink-0" />
                    )}

                    {/* Label */}
                    <span className="flex-1 truncate text-left">
                      {item.label}
                    </span>

                    {/* Badge */}
                    {item.badge !== undefined && item.badge > 0 && (
                      <span className="bg-hud-accent text-hud-background rounded px-1.5 py-0.5 font-mono text-[10px]">
                        {item.badge > 99 ? "99+" : item.badge}
                      </span>
                    )}
                  </button>
                </li>

                {/* Divider */}
                {dividers && index < items.length - 1 && (
                  <li>
                    <div className="bg-hud-border my-1 h-px" />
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
