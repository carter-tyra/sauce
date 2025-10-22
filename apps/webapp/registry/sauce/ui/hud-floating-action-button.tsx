"use client"

import * as React from "react"
import { Plus, X } from "lucide-react"

import { cn } from "@/lib/utils"

import { HudButton } from "./hud-button"

export interface HudFloatingActionButtonAction {
  icon: React.ReactNode
  label: string
  onClick: () => void
}

export interface HudFloatingActionButtonProps {
  icon?: React.ReactNode
  actions?: HudFloatingActionButtonAction[]
  position?: "bottom-right" | "bottom-left" | "top-right" | "top-left"
  className?: string
}

export function HudFloatingActionButton({
  icon = <Plus className="h-5 w-5" />,
  actions = [],
  position = "bottom-right",
  className,
}: HudFloatingActionButtonProps) {
  const [isOpen, setIsOpen] = React.useState(false)

  const positionClasses = {
    "bottom-right": "bottom-6 right-6",
    "bottom-left": "bottom-6 left-6",
    "top-right": "top-6 right-6",
    "top-left": "top-6 left-6",
  }

  const actionsDirection = position.startsWith("top") ? "down" : "up"

  return (
    <div className={cn("fixed z-50", positionClasses[position], className)}>
      {/* Actions */}
      {isOpen && actions.length > 0 && (
        <div
          className={cn(
            "mb-4 flex flex-col gap-3",
            actionsDirection === "down" ? "flex-col-reverse" : "flex-col"
          )}
        >
          {actions.map((action, index) => (
            <div
              key={index}
              className="flex items-center gap-3"
              style={{
                animation: `fadeInScale 0.2s ease-out ${index * 0.05}s both`,
              }}
            >
              {position.includes("right") && (
                <span className="border-foreground/20 bg-background text-foreground rounded border px-3 py-1 font-mono text-xs whitespace-nowrap shadow-sm">
                  {action.label}
                </span>
              )}
              <HudButton
                variant="outline"
                size="icon"
                onClick={() => {
                  action.onClick()
                  setIsOpen(false)
                }}
                className="h-12 w-12 shadow-lg"
              >
                {action.icon}
              </HudButton>
              {position.includes("left") && (
                <span className="border-foreground/20 bg-background text-foreground rounded border px-3 py-1 font-mono text-xs whitespace-nowrap shadow-sm">
                  {action.label}
                </span>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Main Button */}
      <HudButton
        variant="default"
        size="icon"
        onClick={() => setIsOpen(!isOpen)}
        className="h-14 w-14 shadow-lg transition-transform hover:scale-110"
      >
        {isOpen ? <X className="h-5 w-5" /> : icon}
      </HudButton>

      <style jsx global>{`
        @keyframes fadeInScale {
          from {
            opacity: 0;
            transform: scale(0.8);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
      `}</style>
    </div>
  )
}
