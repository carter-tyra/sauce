"use client"

import * as React from "react"
import { AnimatePresence, motion } from "motion/react"

import { cn } from "@/lib/utils"

export interface RailItem {
  id: string
  label: string
  icon: React.ReactNode
  href?: string
  badge?: string | number
  active?: boolean
  onClick?: () => void
}

export interface HudSidebarRailProps
  extends React.HTMLAttributes<HTMLDivElement> {
  items: RailItem[]
  header?: React.ReactNode
  footer?: React.ReactNode
  expandable?: boolean
  expandedWidth?: "sm" | "md" | "lg"
  corners?: boolean
  glow?: boolean
}

const expandedWidthClasses = {
  sm: "w-48",
  md: "w-64",
  lg: "w-80",
}

const HudSidebarRail = React.forwardRef<HTMLDivElement, HudSidebarRailProps>(
  (
    {
      className,
      items,
      header,
      footer,
      expandable = true,
      expandedWidth = "md",
      corners = true,
      glow = false,
      ...props
    },
    ref
  ) => {
    const [expanded, setExpanded] = React.useState(false)
    const [hoveredItem, setHoveredItem] = React.useState<string | null>(null)

    return (
      <aside
        ref={ref}
        onMouseEnter={() => expandable && setExpanded(true)}
        onMouseLeave={() => expandable && setExpanded(false)}
        className={cn(
          "border-hud-border bg-hud-bg relative h-full border-r-2",
          "transition-all duration-300",
          expanded ? expandedWidthClasses[expandedWidth] : "w-16",
          corners && "hud-corners",
          glow && "shadow-[0_0_20px_rgba(255,255,255,0.1)]",
          className
        )}
        {...props}
      >
        <div className="flex h-full flex-col">
          {/* Header */}
          {header && (
            <div className="border-hud-border flex min-h-[64px] items-center border-b-2 p-4">
              <AnimatePresence mode="wait">
                {expanded ? (
                  <motion.div
                    key="expanded"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="w-full"
                  >
                    {header}
                  </motion.div>
                ) : (
                  <motion.div
                    key="collapsed"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="flex w-full justify-center"
                  >
                    <div className="border-hud-accent bg-hud-accent/10 flex h-8 w-8 items-center justify-center border-2">
                      <div className="bg-hud-accent h-3 w-3" />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}

          {/* Navigation Items */}
          <nav className="flex-1 overflow-y-auto p-2">
            <div className="space-y-1">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="relative"
                  onMouseEnter={() => setHoveredItem(item.id)}
                  onMouseLeave={() => setHoveredItem(null)}
                >
                  <button
                    onClick={item.onClick}
                    className={cn(
                      "flex w-full items-center gap-3 px-3 py-3 font-mono text-sm",
                      "border-2 border-transparent transition-all duration-200",
                      item.active
                        ? "text-hud-accent border-hud-accent bg-hud-accent/5"
                        : "text-hud-text-secondary hover:text-hud-text hover:border-hud-border",
                      !expanded && "justify-center"
                    )}
                  >
                    <span className="relative flex-shrink-0">
                      {item.icon}
                      {item.badge && !expanded && (
                        <span className="bg-hud-accent absolute -top-1 -right-1 h-2 w-2 rounded-full" />
                      )}
                    </span>
                    {expanded && (
                      <motion.div
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="flex flex-1 items-center gap-2"
                      >
                        <span className="truncate tracking-wider uppercase">
                          {item.label}
                        </span>
                        {item.badge && (
                          <span className="bg-hud-accent/20 text-hud-accent border-hud-accent/30 border px-1.5 py-0.5 font-mono text-[9px]">
                            {item.badge}
                          </span>
                        )}
                      </motion.div>
                    )}
                  </button>

                  {/* Tooltip for collapsed state */}
                  {!expanded && hoveredItem === item.id && (
                    <motion.div
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      className={cn(
                        "absolute top-0 left-full z-50 ml-2",
                        "bg-hud-bg border-hud-border border-2 px-3 py-2",
                        "text-hud-text font-mono text-sm whitespace-nowrap",
                        "pointer-events-none",
                        corners && "hud-corners"
                      )}
                    >
                      {item.label}
                      {item.badge && (
                        <span className="bg-hud-accent/20 text-hud-accent border-hud-accent/30 ml-2 border px-1.5 py-0.5 text-[9px]">
                          {item.badge}
                        </span>
                      )}
                    </motion.div>
                  )}
                </div>
              ))}
            </div>
          </nav>

          {/* Footer */}
          {footer && (
            <div className="border-hud-border border-t-2 p-4">
              <AnimatePresence mode="wait">
                {expanded ? (
                  <motion.div
                    key="expanded"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    {footer}
                  </motion.div>
                ) : (
                  <motion.div
                    key="collapsed"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="flex justify-center"
                  >
                    <div className="border-hud-border bg-hud-accent/10 h-8 w-8 rounded-full border-2" />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}
        </div>
      </aside>
    )
  }
)

HudSidebarRail.displayName = "HudSidebarRail"

export { HudSidebarRail }
