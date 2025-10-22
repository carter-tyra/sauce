"use client"

import * as React from "react"
import { Maximize2, Minimize2, RefreshCw, Settings } from "lucide-react"
import { motion } from "motion/react"

import { cn } from "@/lib/utils"

export interface Widget {
  id: string
  title: string
  type: "metric" | "chart" | "list" | "status" | "custom"
  content: React.ReactNode
  refreshable?: boolean
  collapsible?: boolean
  size?: "sm" | "md" | "lg"
}

interface HudSidebarDashboardProps {
  widgets: Widget[]
  width?: number
  refreshInterval?: number
  allowReorder?: boolean
  allowCustomize?: boolean
  onWidgetClick?: (widget: Widget) => void
  onRefresh?: (widgetId: string) => void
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

const widgetSizeClasses = {
  sm: "h-24",
  md: "h-32",
  lg: "h-48",
}

export function HudSidebarDashboard({
  widgets,
  width = 320,
  refreshInterval,
  allowReorder = false,
  allowCustomize = false,
  onWidgetClick,
  onRefresh,
  corners = true,
  glow = "subtle",
  className,
}: HudSidebarDashboardProps) {
  const [collapsedWidgets, setCollapsedWidgets] = React.useState<Set<string>>(
    new Set()
  )
  const [refreshingWidgets, setRefreshingWidgets] = React.useState<Set<string>>(
    new Set()
  )

  // Auto-refresh widgets
  React.useEffect(() => {
    if (!refreshInterval || !onRefresh) return

    const interval = setInterval(() => {
      widgets.forEach((widget) => {
        if (widget.refreshable) {
          onRefresh(widget.id)
        }
      })
    }, refreshInterval)

    return () => clearInterval(interval)
  }, [refreshInterval, widgets, onRefresh])

  const toggleCollapse = (widgetId: string) => {
    setCollapsedWidgets((prev) => {
      const next = new Set(prev)
      if (next.has(widgetId)) {
        next.delete(widgetId)
      } else {
        next.add(widgetId)
      }
      return next
    })
  }

  const handleRefresh = async (widgetId: string) => {
    if (!onRefresh) return

    setRefreshingWidgets((prev) => new Set([...prev, widgetId]))
    await onRefresh(widgetId)
    setTimeout(() => {
      setRefreshingWidgets((prev) => {
        const next = new Set(prev)
        next.delete(widgetId)
        return next
      })
    }, 500)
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

      {/* Header */}
      <div className="border-hud-border border-b p-3">
        <div className="flex items-center justify-between">
          <h2 className="text-hud-text font-mono text-xs tracking-wider uppercase">
            Dashboard
          </h2>
          {allowCustomize && (
            <button className="hover:bg-hud-background-secondary rounded p-1 transition-colors">
              <Settings className="text-hud-text-muted h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Widgets */}
      <div className="h-[calc(100%-60px)] space-y-3 overflow-y-auto p-3">
        {widgets.map((widget) => (
          <WidgetCard
            key={widget.id}
            widget={widget}
            collapsed={collapsedWidgets.has(widget.id)}
            refreshing={refreshingWidgets.has(widget.id)}
            onToggleCollapse={() => toggleCollapse(widget.id)}
            onRefresh={() => handleRefresh(widget.id)}
            onClick={() => onWidgetClick?.(widget)}
          />
        ))}
      </div>
    </div>
  )
}

interface WidgetCardProps {
  widget: Widget
  collapsed: boolean
  refreshing: boolean
  onToggleCollapse: () => void
  onRefresh: () => void
  onClick: () => void
}

function WidgetCard({
  widget,
  collapsed,
  refreshing,
  onToggleCollapse,
  onRefresh,
  onClick,
}: WidgetCardProps) {
  return (
    <motion.div
      layout
      className="bg-hud-background-secondary border-hud-border overflow-hidden rounded border"
    >
      {/* Widget Header */}
      <div className="border-hud-border flex items-center justify-between border-b p-2">
        <h3 className="text-hud-text truncate font-mono text-xs">
          {widget.title}
        </h3>
        <div className="flex items-center gap-1">
          {widget.refreshable && (
            <button
              onClick={(e) => {
                e.stopPropagation()
                onRefresh()
              }}
              className="hover:bg-hud-background rounded p-1 transition-colors"
              disabled={refreshing}
            >
              <RefreshCw
                className={cn(
                  "text-hud-text-muted h-3 w-3",
                  refreshing && "animate-spin"
                )}
              />
            </button>
          )}
          {widget.collapsible && (
            <button
              onClick={(e) => {
                e.stopPropagation()
                onToggleCollapse()
              }}
              className="hover:bg-hud-background rounded p-1 transition-colors"
            >
              {collapsed ? (
                <Maximize2 className="text-hud-text-muted h-3 w-3" />
              ) : (
                <Minimize2 className="text-hud-text-muted h-3 w-3" />
              )}
            </button>
          )}
        </div>
      </div>

      {/* Widget Content */}
      {!collapsed && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.2 }}
          className={cn(
            "hover:bg-hud-background/50 cursor-pointer p-3 transition-colors",
            widgetSizeClasses[widget.size || "md"]
          )}
          onClick={onClick}
        >
          {widget.content}
        </motion.div>
      )}
    </motion.div>
  )
}
