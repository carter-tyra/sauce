"use client"

import * as React from "react"
import { RefreshCw, Settings, Maximize2, Minimize2 } from "lucide-react"
import { cn } from "@/lib/utils"
import { motion } from "motion/react"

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
  const [collapsedWidgets, setCollapsedWidgets] = React.useState<Set<string>>(new Set())
  const [refreshingWidgets, setRefreshingWidgets] = React.useState<Set<string>>(new Set())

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

      {/* Header */}
      <div className="p-3 border-b border-hud-border">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-mono uppercase tracking-wider text-hud-text">Dashboard</h2>
          {allowCustomize && (
            <button className="p-1 hover:bg-hud-background-secondary rounded transition-colors">
              <Settings className="w-4 h-4 text-hud-text-muted" />
            </button>
          )}
        </div>
      </div>

      {/* Widgets */}
      <div className="overflow-y-auto h-[calc(100%-60px)] p-3 space-y-3">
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

function WidgetCard({ widget, collapsed, refreshing, onToggleCollapse, onRefresh, onClick }: WidgetCardProps) {
  return (
    <motion.div layout className="bg-hud-background-secondary border border-hud-border rounded overflow-hidden">
      {/* Widget Header */}
      <div className="flex items-center justify-between p-2 border-b border-hud-border">
        <h3 className="text-xs font-mono text-hud-text truncate">{widget.title}</h3>
        <div className="flex items-center gap-1">
          {widget.refreshable && (
            <button
              onClick={(e) => {
                e.stopPropagation()
                onRefresh()
              }}
              className="p-1 hover:bg-hud-background rounded transition-colors"
              disabled={refreshing}
            >
              <RefreshCw className={cn("w-3 h-3 text-hud-text-muted", refreshing && "animate-spin")} />
            </button>
          )}
          {widget.collapsible && (
            <button
              onClick={(e) => {
                e.stopPropagation()
                onToggleCollapse()
              }}
              className="p-1 hover:bg-hud-background rounded transition-colors"
            >
              {collapsed ? (
                <Maximize2 className="w-3 h-3 text-hud-text-muted" />
              ) : (
                <Minimize2 className="w-3 h-3 text-hud-text-muted" />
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
            "p-3 cursor-pointer hover:bg-hud-background/50 transition-colors",
            widgetSizeClasses[widget.size || "md"],
          )}
          onClick={onClick}
        >
          {widget.content}
        </motion.div>
      )}
    </motion.div>
  )
}
