"use client"

import * as React from "react"
import { ChevronRight, Search } from "lucide-react"
import { AnimatePresence, motion } from "motion/react"

import { cn } from "@/lib/utils"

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

export interface HudSidebarCommandProps
  extends React.HTMLAttributes<HTMLDivElement> {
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

const HudSidebarCommand = React.forwardRef<
  HTMLDivElement,
  HudSidebarCommandProps
>(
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
    ref
  ) => {
    const [collapsed, setCollapsed] = React.useState(defaultCollapsed)
    const [searchQuery, setSearchQuery] = React.useState("")
    const [openSections, setOpenSections] = React.useState<string[]>(
      sections.filter((s) => s.defaultOpen).map((s) => s.id)
    )
    const [expandedItems, setExpandedItems] = React.useState<string[]>([])

    const toggleSection = (sectionId: string) => {
      setOpenSections((prev) =>
        prev.includes(sectionId)
          ? prev.filter((id) => id !== sectionId)
          : [...prev, sectionId]
      )
    }

    const toggleItem = (itemId: string) => {
      setExpandedItems((prev) =>
        prev.includes(itemId)
          ? prev.filter((id) => id !== itemId)
          : [...prev, itemId]
      )
    }

    const handleSearch = (query: string) => {
      setSearchQuery(query)
      onSearch?.(query)
    }

    const filterItems = (items: SidebarItem[]): SidebarItem[] => {
      if (!searchQuery) return items
      return items.filter((item) =>
        item.label.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }

    return (
      <aside
        ref={ref}
        className={cn(
          "border-hud-border bg-hud-bg relative h-full border-r-2",
          "transition-all duration-300",
          collapsed ? "w-16" : widthClasses[width],
          corners && "hud-corners",
          glow && "shadow-[0_0_20px_rgba(255,255,255,0.1)]",
          className
        )}
        {...props}
      >
        <div className="flex h-full flex-col">
          {/* Header */}
          {header && (
            <div className="border-hud-border border-b-2 p-4">
              <div className="flex items-center justify-between">
                {!collapsed && <div className="flex-1">{header}</div>}
                {collapsible && (
                  <button
                    onClick={() => setCollapsed(!collapsed)}
                    className="text-hud-text-secondary hover:text-hud-accent p-1 transition-colors"
                    aria-label={
                      collapsed ? "Expand sidebar" : "Collapse sidebar"
                    }
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      className={cn(
                        "transition-transform",
                        collapsed && "rotate-180"
                      )}
                    >
                      <path
                        d="M10 4L6 8L10 12"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="square"
                      />
                    </svg>
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Search */}
          {searchable && !collapsed && (
            <div className="border-hud-border border-b-2 p-3">
              <div className="relative">
                <Search className="text-hud-text-muted absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="SEARCH..."
                  value={searchQuery}
                  onChange={(e) => handleSearch(e.target.value)}
                  className={cn(
                    "bg-hud-bg border-hud-border w-full border-2 py-2 pr-3 pl-10",
                    "text-hud-text placeholder:text-hud-text-muted font-mono text-sm",
                    "focus:border-hud-accent transition-colors focus:outline-none"
                  )}
                />
              </div>
            </div>
          )}

          {/* Navigation Sections */}
          <nav className="flex-1 space-y-4 overflow-y-auto p-2">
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
                          "flex w-full items-center justify-center p-2",
                          "border-2 border-transparent transition-all duration-200",
                          item.active
                            ? "text-hud-accent border-hud-accent bg-hud-accent/5"
                            : "text-hud-text-secondary hover:text-hud-text hover:border-hud-border"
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
                    className="text-hud-text-muted hover:text-hud-text group mb-1 flex w-full items-center justify-between px-2 py-1 transition-colors"
                  >
                    <div className="flex items-center gap-2">
                      <ChevronRight
                        className={cn(
                          "h-3 w-3 transition-transform",
                          isOpen && "rotate-90"
                        )}
                        strokeWidth={3}
                      />
                      <span className="font-mono text-[10px] tracking-wider uppercase">
                        {section.title}
                      </span>
                    </div>
                    {section.badge && (
                      <span className="bg-hud-accent/20 text-hud-accent border-hud-accent/30 border px-1.5 py-0.5 font-mono text-[9px]">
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
          {footer && !collapsed && (
            <div className="border-hud-border border-t-2 p-4">{footer}</div>
          )}
        </div>

        {/* Scanline Effect */}
        <div className="pointer-events-none absolute inset-0 opacity-5">
          <div className="absolute inset-0 bg-[linear-gradient(0deg,transparent_50%,rgba(255,255,255,0.03)_50%)] bg-[length:100%_4px]" />
        </div>
      </aside>
    )
  }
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
          "flex w-full items-center gap-2 px-3 py-2 font-mono text-sm",
          "border-2 border-transparent transition-all duration-200",
          item.active
            ? "text-hud-accent border-hud-accent bg-hud-accent/5"
            : "text-hud-text-secondary hover:text-hud-text hover:border-hud-border"
        )}
        style={{ paddingLeft: `${12 + level * 16}px` }}
      >
        {hasChildren && (
          <ChevronRight
            className={cn(
              "h-3 w-3 flex-shrink-0 transition-transform",
              expanded && "rotate-90"
            )}
          />
        )}
        {item.icon && <span className="flex-shrink-0">{item.icon}</span>}
        <span className="flex-1 truncate text-left tracking-wider uppercase">
          {item.label}
        </span>
        {item.badge && (
          <span className="bg-hud-accent/20 text-hud-accent border-hud-accent/30 flex-shrink-0 border px-1.5 py-0.5 font-mono text-[9px]">
            {item.badge}
          </span>
        )}
      </button>

      {/* Nested Items */}
      {hasChildren && expanded && (
        <div className="mt-1 space-y-1">
          {item.children!.map((child) => (
            <SidebarItemComponent
              key={child.id}
              item={child}
              expanded={false}
              onToggle={() => {}}
              level={level + 1}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export { HudSidebarCommand }
