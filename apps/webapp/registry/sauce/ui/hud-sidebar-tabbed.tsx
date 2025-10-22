"use client"

import * as React from "react"
import { motion } from "motion/react"

import { cn } from "@/lib/utils"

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
  const [internalActiveTab, setInternalActiveTab] = React.useState(
    defaultTab || tabs[0]?.id
  )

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
        "bg-hud-background border-hud-border relative flex h-full border-r",
        isHorizontal ? "flex-col" : "flex-row",
        glowClasses[glow],
        className
      )}
      style={{ width }}
    >
      {/* Corner Brackets */}
      {corners && (
        <>
          <div className="border-hud-accent absolute top-0 left-0 z-10 h-3 w-3 border-t border-l" />
          <div className="border-hud-accent absolute top-0 right-0 z-10 h-3 w-3 border-t border-r" />
          <div className="border-hud-accent absolute bottom-0 left-0 z-10 h-3 w-3 border-b border-l" />
          <div className="border-hud-accent absolute right-0 bottom-0 z-10 h-3 w-3 border-r border-b" />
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

function TabBar({
  tabs,
  activeTab,
  orientation,
  showLabels,
  onTabChange,
}: TabBarProps) {
  const isHorizontal = orientation === "horizontal"

  return (
    <div
      className={cn(
        "bg-hud-background-secondary border-hud-border flex",
        isHorizontal
          ? "flex-row overflow-x-auto border-b"
          : "flex-col overflow-y-auto border-r"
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
              "relative flex items-center gap-2 p-3 font-mono text-xs transition-colors",
              isHorizontal ? "min-w-[80px] flex-col" : "w-full flex-row",
              isActive
                ? "bg-hud-background text-hud-accent"
                : "text-hud-text-muted hover:text-hud-text hover:bg-hud-background/50",
              tab.disabled && "cursor-not-allowed opacity-50"
            )}
          >
            {/* Active Indicator */}
            {isActive && (
              <motion.div
                layoutId="activeTab"
                className={cn(
                  "bg-hud-accent absolute",
                  isHorizontal
                    ? "right-0 bottom-0 left-0 h-0.5"
                    : "top-0 bottom-0 left-0 w-0.5"
                )}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
              />
            )}

            {/* Icon */}
            {typeof Icon === "function" && <Icon className="h-4 w-4" />}

            {/* Label */}
            {showLabels && <span className="truncate">{tab.label}</span>}

            {/* Badge */}
            {tab.badge !== undefined && tab.badge > 0 && (
              <span className="bg-hud-accent text-hud-background absolute top-1 right-1 rounded px-1 py-0.5 font-mono text-[10px]">
                {tab.badge > 99 ? "99+" : tab.badge}
              </span>
            )}
          </button>
        )
      })}
    </div>
  )
}
