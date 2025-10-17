"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { Search, ChevronRight } from "lucide-react"
import { motion, AnimatePresence } from "motion/react"

export interface SidebarSection {
  id: string
  title: string
  badge?: string | number
  items: SidebarItem[]
  defaultOpen?: boolean
}

export interface SidebarItem {
  id: string
  label: string
  icon?: React.ReactNode
  href?: string
  badge?: string | number
  active?: boolean
  onClick?: () => void
  children?: SidebarItem[]
}

export interface HudSidebarCommandProps extends React.HTMLAttributes<HTMLDivElement> {
  sections: SidebarSection[]
  header?: React.ReactNode
  footer?: React.ReactNode
  width?: "sm" | "md" | "lg" | "xl"
  collapsible?: boolean
  defaultCollapsed?: boolean
  searchable?: boolean
  corners?: boolean
  glow?: boolean
  onSearch?: (query: string) => void
}

const widthClasses = {
  sm: "w-48",
  md: "w-64",
  lg: "w-80",
  xl: "w-96",
}

const HudSidebarCommand = React.forwardRef<HTMLDivElement, HudSidebarCommandProps>(
  (
    {
      className,
      sections,
      header,
      footer,
      width = "md",
      collapsible = true,
      defaultCollapsed = false,
      searchable = true,
      corners = true,
      glow = false,
      onSearch,
      ...props
    },
    ref,
  ) => {
    const [collapsed, setCollapsed] = React.useState(defaultCollapsed)
    const [searchQuery, setSearchQuery] = React.useState("")
    const [openSections, setOpenSections] = React.useState<string[]>(
      sections.filter((s) => s.defaultOpen).map((s) => s.id),
    )
    const [expandedItems, setExpandedItems] = React.useState<string[]>([])

    const toggleSection = (sectionId: string) => {
      setOpenSections((prev) =>
        prev.includes(sectionId) ? prev.filter((id) => id !== sectionId) : [...prev, sectionId],
      )
    }

    const toggleItem = (itemId: string) => {
      setExpandedItems((prev) => (prev.includes(itemId) ? prev.filter((id) => id !== itemId) : [...prev, itemId]))
    }

    const handleSearch = (query: string) => {
      setSearchQuery(query)
      onSearch?.(query)
    }

    const filterItems = (items: SidebarItem[]): SidebarItem[] => {
      if (!searchQuery) return items
      return items.filter((item) => item.label.toLowerCase().includes(searchQuery.toLowerCase()))
    }

    return (
      <aside
        ref={ref}
        className={cn(
          "h-full border-r-2 border-hud-border bg-hud-bg relative",
          "transition-all duration-300",
          collapsed ? "w-16" : widthClasses[width],
          corners && "hud-corners",
          glow && "shadow-[0_0_20px_rgba(255,255,255,0.1)]",
          className,
        )}
        {...props}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          {header && (
            <div className="p-4 border-b-2 border-hud-border">
              <div className="flex items-center justify-between">
                {!collapsed && <div className="flex-1">{header}</div>}
                {collapsible && (
                  <button
                    onClick={() => setCollapsed(!collapsed)}
                    className="p-1 text-hud-text-secondary hover:text-hud-accent transition-colors"
                    aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      className={cn("transition-transform", collapsed && "rotate-180")}
                    >
                      <path d="M10 4L6 8L10 12" stroke="currentColor" strokeWidth="2" strokeLinecap="square" />
                    </svg>
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Search */}
          {searchable && !collapsed && (
            <div className="p-3 border-b-2 border-hud-border">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-hud-text-muted" />
                <input
                  type="text"
                  placeholder="SEARCH..."
                  value={searchQuery}
                  onChange={(e) => handleSearch(e.target.value)}
                  className={cn(
                    "w-full pl-10 pr-3 py-2 bg-hud-bg border-2 border-hud-border",
                    "text-sm font-mono text-hud-text placeholder:text-hud-text-muted",
                    "focus:outline-none focus:border-hud-accent transition-colors",
                  )}
                />
              </div>
            </div>
          )}

          {/* Navigation Sections */}
          <nav className="flex-1 overflow-y-auto p-2 space-y-4">
            {sections.map((section) => {
              const isOpen = openSections.includes(section.id)
              const filteredItems = filterItems(section.items)

              if (collapsed) {
                return (
                  <div key={section.id} className="space-y-1">
                    {section.items.map((item) => (
                      <button
                        key={item.id}
                        onClick={item.onClick}
                        className={cn(
                          "w-full flex items-center justify-center p-2",
                          "border-2 border-transparent transition-all duration-200",
                          item.active
                            ? "text-hud-accent border-hud-accent bg-hud-accent/5"
                            : "text-hud-text-secondary hover:text-hud-text hover:border-hud-border",
                        )}
                        title={item.label}
                      >
                        {item.icon}
                      </button>
                    ))}
                  </div>
                )
              }

              return (
                <div key={section.id}>
                  {/* Section Header */}
                  <button
                    onClick={() => toggleSection(section.id)}
                    className="w-full flex items-center justify-between px-2 py-1 mb-1 text-hud-text-muted hover:text-hud-text transition-colors group"
                  >
                    <div className="flex items-center gap-2">
                      <ChevronRight
                        className={cn("w-3 h-3 transition-transform", isOpen && "rotate-90")}
                        strokeWidth={3}
                      />
                      <span className="text-[10px] font-mono uppercase tracking-wider">{section.title}</span>
                    </div>
                    {section.badge && (
                      <span className="px-1.5 py-0.5 text-[9px] font-mono bg-hud-accent/20 text-hud-accent border border-hud-accent/30">
                        {section.badge}
                      </span>
                    )}
                  </button>

                  {/* Section Items */}
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="space-y-1 overflow-hidden"
                      >
                        {filteredItems.map((item) => (
                          <SidebarItemComponent
                            key={item.id}
                            item={item}
                            expanded={expandedItems.includes(item.id)}
                            onToggle={() => toggleItem(item.id)}
                          />
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </nav>

          {/* Footer */}
          {footer && !collapsed && <div className="p-4 border-t-2 border-hud-border">{footer}</div>}
        </div>

        {/* Scanline Effect */}
        <div className="absolute inset-0 pointer-events-none opacity-5">
          <div className="absolute inset-0 bg-[linear-gradient(0deg,transparent_50%,rgba(255,255,255,0.03)_50%)] bg-[length:100%_4px]" />
        </div>
      </aside>
    )
  },
)

HudSidebarCommand.displayName = "HudSidebarCommand"

// Sidebar Item Component with nested support
const SidebarItemComponent = ({
  item,
  expanded,
  onToggle,
  level = 0,
}: {
  item: SidebarItem
  expanded: boolean
  onToggle: () => void
  level?: number
}) => {
  const hasChildren = item.children && item.children.length > 0

  return (
    <div>
      <button
        onClick={() => {
          if (hasChildren) {
            onToggle()
          }
          item.onClick?.()
        }}
        className={cn(
          "w-full flex items-center gap-2 px-3 py-2 text-sm font-mono",
          "border-2 border-transparent transition-all duration-200",
          item.active
            ? "text-hud-accent border-hud-accent bg-hud-accent/5"
            : "text-hud-text-secondary hover:text-hud-text hover:border-hud-border",
        )}
        style={{ paddingLeft: `${12 + level * 16}px` }}
      >
        {hasChildren && (
          <ChevronRight className={cn("w-3 h-3 transition-transform flex-shrink-0", expanded && "rotate-90")} />
        )}
        {item.icon && <span className="flex-shrink-0">{item.icon}</span>}
        <span className="flex-1 text-left uppercase tracking-wider truncate">{item.label}</span>
        {item.badge && (
          <span className="px-1.5 py-0.5 text-[9px] font-mono bg-hud-accent/20 text-hud-accent border border-hud-accent/30 flex-shrink-0">
            {item.badge}
          </span>
        )}
      </button>

      {/* Nested Items */}
      {hasChildren && expanded && (
        <div className="space-y-1 mt-1">
          {item.children!.map((child) => (
            <SidebarItemComponent key={child.id} item={child} expanded={false} onToggle={() => {}} level={level + 1} />
          ))}
        </div>
      )}
    </div>
  )
}

export { HudSidebarCommand }
