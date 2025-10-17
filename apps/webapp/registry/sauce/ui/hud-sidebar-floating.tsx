"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { X } from "lucide-react"
import { motion, AnimatePresence } from "motion/react"

export interface FloatingSidebarItem {
  id: string
  label: string
  icon?: React.ReactNode
  href?: string
  badge?: string | number
  active?: boolean
  onClick?: () => void
}

export interface HudSidebarFloatingProps extends React.HTMLAttributes<HTMLDivElement> {
  items: FloatingSidebarItem[]
  header?: React.ReactNode
  footer?: React.ReactNode
  position?: "left" | "right"
  width?: "sm" | "md" | "lg"
  open?: boolean
  onOpenChange?: (open: boolean) => void
  backdrop?: boolean
  corners?: boolean
  glow?: boolean
}

const widthClasses = {
  sm: "w-64",
  md: "w-80",
  lg: "w-96",
}

const HudSidebarFloating = React.forwardRef<HTMLDivElement, HudSidebarFloatingProps>(
  (
    {
      className,
      items,
      header,
      footer,
      position = "left",
      width = "md",
      open = false,
      onOpenChange,
      backdrop = true,
      corners = true,
      glow = true,
      ...props
    },
    ref,
  ) => {
    return (
      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop */}
            {backdrop && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => onOpenChange?.(false)}
                className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
              />
            )}

            {/* Floating Sidebar */}
            <motion.aside
              ref={ref}
              initial={{ x: position === "left" ? "-100%" : "100%" }}
              animate={{ x: 0 }}
              exit={{ x: position === "left" ? "-100%" : "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className={cn(
                "fixed top-0 h-full z-50",
                "border-2 border-hud-border bg-hud-bg/95 backdrop-blur-md",
                widthClasses[width],
                position === "left" ? "left-0 border-l-0" : "right-0 border-r-0",
                corners && "hud-corners",
                glow && "shadow-[0_0_40px_rgba(255,255,255,0.15)]",
                className,
              )}
              {...props}
            >
              <div className="flex flex-col h-full">
                {/* Header with Close Button */}
                <div className="p-4 border-b-2 border-hud-border flex items-center justify-between">
                  <div className="flex-1">{header}</div>
                  <button
                    onClick={() => onOpenChange?.(false)}
                    className="p-1 text-hud-text-secondary hover:text-hud-accent transition-colors"
                    aria-label="Close sidebar"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Navigation Items */}
                <nav className="flex-1 overflow-y-auto p-4">
                  <div className="space-y-2">
                    {items.map((item) => (
                      <button
                        key={item.id}
                        onClick={() => {
                          item.onClick?.()
                          onOpenChange?.(false)
                        }}
                        className={cn(
                          "w-full flex items-center gap-3 px-4 py-3 text-sm font-mono",
                          "border-2 transition-all duration-200",
                          "relative overflow-hidden group",
                          item.active
                            ? "text-hud-accent border-hud-accent bg-hud-accent/10"
                            : "text-hud-text-secondary border-hud-border hover:text-hud-text hover:border-hud-accent hover:bg-hud-accent/5",
                          corners && "hud-corners",
                        )}
                      >
                        {/* Hover Effect */}
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-hud-accent/5 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />

                        {item.icon && <span className="flex-shrink-0 relative z-10">{item.icon}</span>}
                        <span className="flex-1 text-left uppercase tracking-wider relative z-10">{item.label}</span>
                        {item.badge && (
                          <span className="px-2 py-1 text-[10px] font-mono bg-hud-accent/20 text-hud-accent border border-hud-accent/30 relative z-10">
                            {item.badge}
                          </span>
                        )}
                      </button>
                    ))}
                  </div>
                </nav>

                {/* Footer */}
                {footer && <div className="p-4 border-t-2 border-hud-border">{footer}</div>}
              </div>

              {/* Grid Background */}
              <div className="absolute inset-0 pointer-events-none opacity-5">
                <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(0deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:20px_20px]" />
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    )
  },
)

HudSidebarFloating.displayName = "HudSidebarFloating"

export { HudSidebarFloating }
