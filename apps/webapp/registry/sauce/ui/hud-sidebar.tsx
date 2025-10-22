"use client"

import * as React from "react"
import Link from "next/link"

import { cn } from "@/lib/utils"

type SidebarItem = {
  label: string
  href: string
  icon?: React.ReactNode
  active?: boolean
  onClick?: (event: React.MouseEvent<HTMLAnchorElement>) => void
}

type SidebarGroup = {
  label?: string
  items: SidebarItem[]
}

export interface HudSidebarProps extends React.HTMLAttributes<HTMLDivElement> {
  items?: SidebarItem[]
  groups?: SidebarGroup[]
  header?: React.ReactNode
  footer?: React.ReactNode
  collapsible?: boolean
  defaultCollapsed?: boolean
  corners?: boolean
  variant?: "default" | "rail"
}

const HudSidebar = React.forwardRef<HTMLDivElement, HudSidebarProps>(
  (
    {
      className,
      items = [],
      groups,
      header,
      footer,
      collapsible = true,
      defaultCollapsed = false,
      corners = true,
      variant = "default",
      ...props
    },
    ref
  ) => {
    const isRail = variant === "rail"
    const [internalCollapsed, setInternalCollapsed] =
      React.useState(defaultCollapsed)
    const collapsed = isRail ? true : internalCollapsed

    const navGroups = React.useMemo<SidebarGroup[]>(() => {
      if (groups && groups.length > 0) {
        return groups
      }
      return items.length > 0 ? [{ items }] : []
    }, [groups, items])

    return (
      <aside
        ref={ref}
        className={cn(
          "border-hud-border bg-hud-bg relative h-full border-r transition-all duration-300",
          collapsed ? "w-16" : "w-64",
          isRail &&
            "w-16 border-r border-l border-white/12 bg-black/95 bg-[linear-gradient(180deg,rgba(255,255,255,0.08)_0%,rgba(0,0,0,0)_45%)] shadow-[0_0_35px_rgba(0,0,0,0.65)]",
          corners && !isRail && "hud-corners",
          className
        )}
        {...props}
      >
        <div className="flex h-full flex-col">
          {/* Header */}
          {header && (
            <div
              className={cn(
                "border-hud-border border-b",
                collapsed ? "p-3" : "p-4",
                isRail && "border-white/12 bg-black/70"
              )}
            >
              {isRail ? (
                <div className="flex flex-col items-center gap-3">
                  <div className="relative flex h-12 w-12 items-center justify-center">
                    <span className="absolute inset-0 rounded-sm border border-white/12" />
                    <span className="absolute inset-[2px] rounded-sm border border-white/6" />
                    <div className="relative z-10 flex h-[46px] w-[46px] items-center justify-center rounded-sm bg-black/60 text-white/70 shadow-[inset_0_0_12px_rgba(255,255,255,0.08)]">
                      {header}
                    </div>
                  </div>
                  <div className="flex w-12 flex-col gap-1">
                    <span className="h-[1px] w-full bg-white/12" />
                    <span className="h-[1px] w-2/3 bg-white/12" />
                  </div>
                </div>
              ) : collapsible ? (
                <button
                  onClick={() => setInternalCollapsed(!collapsed)}
                  className="text-hud-text hover:text-hud-accent flex w-full items-center justify-between transition-colors"
                >
                  {!collapsed && header}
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
              ) : (
                header
              )}
            </div>
          )}

          {/* Navigation */}
          <nav
            className={cn(
              "flex-1 overflow-y-auto",
              collapsed ? "p-2" : "p-2",
              isRail &&
                "px-0 py-6 before:block before:h-px before:w-full before:bg-white/12 before:content-[''] after:block after:h-px after:w-full after:bg-white/10 after:content-['']"
            )}
          >
            <div className={cn("space-y-4", collapsed && "space-y-3")}>
              {navGroups.map((group, groupIndex) => (
                <div
                  key={group.label ?? `group-${groupIndex}`}
                  className="space-y-1"
                >
                  {group.label && (
                    <div
                      className={cn(
                        "text-muted-foreground/80 px-3 font-mono text-[10px] tracking-[-0.03em] uppercase",
                        collapsed && "px-0 text-center"
                      )}
                    >
                      {group.label}
                    </div>
                  )}
                  <div className={cn("space-y-1", collapsed && "space-y-2")}>
                    {group.items.map((item, index) => (
                      <SidebarLink
                        key={`${item.href}-${index}`}
                        item={item}
                        collapsed={collapsed}
                        isRail={isRail}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </nav>

          {/* Footer */}
          {footer && (
            <div
              className={cn(
                "border-hud-border border-t",
                collapsed ? "p-3" : "p-4",
                isRail && "border-white/10 bg-black/40"
              )}
            >
              {collapsed && !isRail ? null : footer}
            </div>
          )}
        </div>
      </aside>
    )
  }
)
HudSidebar.displayName = "HudSidebar"

interface SidebarLinkProps {
  item: SidebarItem
  collapsed: boolean
  isRail: boolean
}

const SidebarLink = ({ item, collapsed, isRail }: SidebarLinkProps) => {
  const content = (
    <>
      {!collapsed && !isRail && (
        <span
          aria-hidden
          className={cn(
            "absolute top-1 bottom-1 left-1 w-[3px] rounded-full bg-transparent transition-all duration-200",
            item.active
              ? "bg-white/80 shadow-[0_0_12px_rgba(255,255,255,0.4)]"
              : "group-hover:bg-white/50 group-hover:shadow-[0_0_8px_rgba(255,255,255,0.3)]"
          )}
        />
      )}
      {(collapsed || isRail) && (
        <span
          aria-hidden
          className={cn(
            "relative flex items-center justify-center transition-all duration-200",
            isRail
              ? "h-[72px] w-[72px]"
              : "h-12 w-12 rounded-sm border border-white/20"
          )}
        >
          {isRail ? (
            <span
              className={cn(
                "relative flex h-full w-full items-center justify-center",
                "before:absolute before:inset-[18px] before:rounded-sm before:border before:border-white/15 before:content-['']",
                "after:absolute after:inset-[8px] after:rounded-sm after:border after:border-white/8 after:content-['']"
              )}
            >
              <span
                className={cn(
                  "relative z-10 flex h-[34px] w-[34px] items-center justify-center rounded-sm bg-black/60 shadow-[inset_0_0_12px_rgba(255,255,255,0.08)]",
                  item.active
                    ? "border border-white/60 text-white shadow-[0_0_35px_rgba(255,255,255,0.45)]"
                    : "border border-white/20 text-white/65 group-hover:border-white/40 group-hover:text-white/90"
                )}
              >
                {item.icon ? (
                  <span className="text-[18px]">{item.icon}</span>
                ) : (
                  <span className="font-mono text-[0.65rem] tracking-[0.6em] uppercase">
                    {item.label.slice(0, 2)}
                  </span>
                )}
              </span>
              {item.active && (
                <>
                  <span className="pointer-events-none absolute top-[18px] left-1/2 h-[6px] w-px -translate-x-1/2 bg-white/30" />
                  <span className="pointer-events-none absolute bottom-[18px] left-1/2 h-[6px] w-px -translate-x-1/2 bg-white/30" />
                </>
              )}
            </span>
          ) : (
            <span
              className={cn(
                "relative flex h-12 w-12 items-center justify-center rounded-sm border border-white/20 text-[0.65rem] tracking-[0.05em]",
                item.active
                  ? "border-white/40 text-white shadow-[0_0_12px_rgba(255,255,255,0.25)]"
                  : "text-hud-text-secondary group-hover:text-foreground group-hover:border-white/20"
              )}
            >
              {item.icon ? item.icon : item.label.slice(0, 2)}
            </span>
          )}
        </span>
      )}
      <div
        className={cn(
          "flex flex-1 items-center gap-3",
          (collapsed || isRail) && "justify-center"
        )}
      >
        {item.icon && !collapsed && !isRail && (
          <span className="flex-shrink-0">{item.icon}</span>
        )}
        {!collapsed && !isRail && (
          <span className="relative z-10">{item.label}</span>
        )}
      </div>
      {!isRail && (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 scale-x-0 bg-gradient-to-r from-white/10 via-white/5 to-transparent opacity-0 transition-all duration-300 group-hover:scale-x-100 group-hover:opacity-100"
        />
      )}
    </>
  )

  return (
    <Link
      href={item.href}
      prefetch={false}
      onClick={(event) => {
        if (item.onClick) {
          item.onClick(event)
          return
        }
        if (item.href.startsWith("#")) {
          event.preventDefault()
          const targetId = item.href.slice(1)
          const target = document.getElementById(targetId)
          if (target) {
            target.scrollIntoView({ behavior: "smooth", block: "start" })
          }
        }
      }}
      className={cn(
        "group focus-visible:ring-ring/40 relative flex items-center gap-3 rounded-sm border border-transparent px-3 py-2 font-mono text-[11px] uppercase transition-all duration-200 focus-visible:ring-2 focus-visible:outline-none",
        collapsed ? "justify-center px-2" : "pl-4",
        isRail
          ? cn(
              "h-[72px] w-full justify-center border-transparent px-0 text-white/60 hover:text-white",
              "focus-visible:ring-0"
            )
          : item.active
            ? "text-foreground border-white/30 bg-white/10 shadow-[0_0_18px_rgba(255,255,255,0.08)]"
            : "text-hud-text-secondary hover:text-foreground hover:border-white/20 hover:bg-white/5"
      )}
      title={collapsed ? item.label : undefined}
    >
      {content}
    </Link>
  )
}

SidebarLink.displayName = "SidebarLink"

export { HudSidebar }
