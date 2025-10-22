"use client"

import * as React from "react"
import { X } from "lucide-react"
import { AnimatePresence, motion } from "motion/react"

import { cn } from "@/lib/utils"

export interface FloatingSidebarItem {
  id: string
  label: string
  icon?: React.ReactNode
  href?: string
  badge?: string | number
  active?: boolean
  onClick?: () => void
}

export interface HudSidebarFloatingProps
  extends React.HTMLAttributes<HTMLDivElement> {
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

const HudSidebarFloating = React.forwardRef<
  HTMLDivElement,
  HudSidebarFloatingProps
>(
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
    ref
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
                className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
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
                "fixed top-0 z-50 h-full",
                "border-hud-border bg-hud-bg/95 border-2 backdrop-blur-md",
                widthClasses[width],
                position === "left"
                  ? "left-0 border-l-0"
                  : "right-0 border-r-0",
                corners && "hud-corners",
                glow && "shadow-[0_0_40px_rgba(255,255,255,0.15)]",
                className
              )}
              {...props}
            >
              <div className="flex h-full flex-col">
                {/* Header with Close Button */}
                <div className="border-hud-border flex items-center justify-between border-b-2 p-4">
                  <div className="flex-1">{header}</div>
                  <button
                    onClick={() => onOpenChange?.(false)}
                    className="text-hud-text-secondary hover:text-hud-accent p-1 transition-colors"
                    aria-label="Close sidebar"
                  >
                    <X className="h-5 w-5" />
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
                          "flex w-full items-center gap-3 px-4 py-3 font-mono text-sm",
                          "border-2 transition-all duration-200",
                          "group relative overflow-hidden",
                          item.active
                            ? "text-hud-accent border-hud-accent bg-hud-accent/10"
                            : "text-hud-text-secondary border-hud-border hover:text-hud-text hover:border-hud-accent hover:bg-hud-accent/5",
                          corners && "hud-corners"
                        )}
                      >
                        {/* Hover Effect */}
                        <div className="via-hud-accent/5 absolute inset-0 translate-x-[-100%] bg-gradient-to-r from-transparent to-transparent transition-transform duration-700 group-hover:translate-x-[100%]" />

                        {item.icon && (
                          <span className="relative z-10 flex-shrink-0">
                            {item.icon}
                          </span>
                        )}
                        <span className="relative z-10 flex-1 text-left tracking-wider uppercase">
                          {item.label}
                        </span>
                        {item.badge && (
                          <span className="bg-hud-accent/20 text-hud-accent border-hud-accent/30 relative z-10 border px-2 py-1 font-mono text-[10px]">
                            {item.badge}
                          </span>
                        )}
                      </button>
                    ))}
                  </div>
                </nav>

                {/* Footer */}
                {footer && (
                  <div className="border-hud-border border-t-2 p-4">
                    {footer}
                  </div>
                )}
              </div>

              {/* Grid Background */}
              <div className="pointer-events-none absolute inset-0 opacity-5">
                <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(0deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:20px_20px]" />
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    )
  }
)

HudSidebarFloating.displayName = "HudSidebarFloating"

export { HudSidebarFloating }
