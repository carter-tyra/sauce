"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

export interface HudDropdownItem {
  label: string
  onClick?: () => void
  icon?: React.ReactNode
  disabled?: boolean
}

export interface HudDropdownProps {
  trigger: React.ReactElement
  items: HudDropdownItem[]
  corners?: boolean
}

const HudDropdown: React.FC<HudDropdownProps> = ({ trigger, items, corners = true }) => {
  const [open, setOpen] = React.useState(false)
  const dropdownRef = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  return (
    <div ref={dropdownRef} className="relative inline-block">
      {React.cloneElement(trigger, { onClick: () => setOpen(!open) })}

      {open && (
        <div
          className={cn(
            "absolute top-full right-0 mt-2 min-w-[200px] z-50",
            "border-2 border-hud-border bg-hud-bg",
            "animate-in fade-in slide-in-from-top-2 duration-150",
            corners && "hud-corners",
          )}
        >
          {items.map((item, index) => (
            <button
              key={index}
              onClick={() => {
                if (!item.disabled) {
                  item.onClick?.()
                  setOpen(false)
                }
              }}
              disabled={item.disabled}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-2",
                "text-sm font-mono text-left",
                "border-b-2 border-hud-border last:border-b-0",
                item.disabled
                  ? "text-hud-text-muted cursor-not-allowed"
                  : "text-hud-text hover:text-hud-accent hover:bg-hud-accent/5",
                "transition-colors",
              )}
            >
              {item.icon && <span className="flex-shrink-0">{item.icon}</span>}
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export { HudDropdown }
