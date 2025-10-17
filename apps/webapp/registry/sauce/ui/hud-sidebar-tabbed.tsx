"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { motion } from "motion/react"

export interface Tab {
  id: string
  label: string
  icon?: React.ElementType
  content: React.ReactNode
  badge?: number
  disabled?: boolean
}

interface HudSidebarTabbedProps {
  tabs: Tab[]
  defaultTab?: string
  activeTab?: string
  orientation?: "horizontal" | "vertical"
  tabPosition?: "top" | "bottom" | "left" | "right"
  width?: number
  showLabels?: boolean
  allowReorder?: boolean
  onTabChange?: (tabId: string) => void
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

export function HudSidebarTabbed({
  tabs,
  defaultTab,
  activeTab: controlledActiveTab,
  orientation = "horizontal",
  tabPosition = "top",
  width = 280,
  showLabels = true,
  allowReorder = false,
  onTabChange,
  corners = true,
  glow = "subtle",
  className,
}: HudSidebarTabbedProps) {
  const [internalActiveTab, setInternalActiveTab] = React.useState(defaultTab || tabs[0]?.id)

  const activeTab = controlledActiveTab ?? internalActiveTab
  const activeTabData = tabs.find((tab) => tab.id === activeTab)

  const handleTabChange = (tabId: string) => {
    if (controlledActiveTab === undefined) {
      setInternalActiveTab(tabId)
    }
    onTabChange?.(tabId)
  }

  const isHorizontal = orientation === "horizontal"
  const isTopOrLeft = tabPosition === "top" || tabPosition === "left"

  return (
    <div
      className={cn(
        "relative h-full bg-hud-background border-r border-hud-border flex",
        isHorizontal ? "flex-col" : "flex-row",
        glowClasses[glow],
        className,
      )}
      style={{ width }}
    >
      {/* Corner Brackets */}
      {corners && (
        <>
          <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-hud-accent z-10" />
          <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-hud-accent z-10" />
          <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-hud-accent z-10" />
          <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-hud-accent z-10" />
        </>
      )}

      {/* Tab Bar */}
      {isTopOrLeft && (
        <TabBar
          tabs={tabs}
          activeTab={activeTab}
          orientation={orientation}
          showLabels={showLabels}
          onTabChange={handleTabChange}
        />
      )}

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto p-3">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
        >
          {activeTabData?.content}
        </motion.div>
      </div>

      {/* Tab Bar (Bottom/Right) */}
      {!isTopOrLeft && (
        <TabBar
          tabs={tabs}
          activeTab={activeTab}
          orientation={orientation}
          showLabels={showLabels}
          onTabChange={handleTabChange}
        />
      )}
    </div>
  )
}

interface TabBarProps {
  tabs: Tab[]
  activeTab: string
  orientation: "horizontal" | "vertical"
  showLabels: boolean
  onTabChange: (tabId: string) => void
}

function TabBar({ tabs, activeTab, orientation, showLabels, onTabChange }: TabBarProps) {
  const isHorizontal = orientation === "horizontal"

  return (
    <div
      className={cn(
        "bg-hud-background-secondary border-hud-border flex",
        isHorizontal ? "flex-row border-b overflow-x-auto" : "flex-col border-r overflow-y-auto",
      )}
    >
      {tabs.map((tab) => {
        const Icon = tab.icon
        const isActive = tab.id === activeTab

        return (
          <button
            key={tab.id}
            onClick={() => !tab.disabled && onTabChange(tab.id)}
            disabled={tab.disabled}
            className={cn(
              "relative flex items-center gap-2 p-3 text-xs font-mono transition-colors",
              isHorizontal ? "flex-col min-w-[80px]" : "flex-row w-full",
              isActive
                ? "bg-hud-background text-hud-accent"
                : "text-hud-text-muted hover:text-hud-text hover:bg-hud-background/50",
              tab.disabled && "opacity-50 cursor-not-allowed",
            )}
          >
            {/* Active Indicator */}
            {isActive && (
              <motion.div
                layoutId="activeTab"
                className={cn(
                  "absolute bg-hud-accent",
                  isHorizontal ? "bottom-0 left-0 right-0 h-0.5" : "left-0 top-0 bottom-0 w-0.5",
                )}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
              />
            )}

            {/* Icon */}
            {typeof Icon === "function" && <Icon className="w-4 h-4" />}

            {/* Label */}
            {showLabels && <span className="truncate">{tab.label}</span>}

            {/* Badge */}
            {tab.badge !== undefined && tab.badge > 0 && (
              <span className="absolute top-1 right-1 px-1 py-0.5 bg-hud-accent text-hud-background text-[10px] font-mono rounded">
                {tab.badge > 99 ? "99+" : tab.badge}
              </span>
            )}
          </button>
        )
      })}
    </div>
  )
}
