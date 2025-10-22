"use client"

import * as React from "react"
import { X } from "lucide-react"

import { cn } from "@/lib/utils"

import { HudButton } from "./hud-button"

export interface HudAnnouncementBannerProps {
  message: React.ReactNode
  action?: React.ReactNode
  dismissible?: boolean
  onDismiss?: () => void
  variant?: "default" | "info" | "success" | "warning" | "error"
  position?: "top" | "bottom"
  className?: string
}

export function HudAnnouncementBanner({
  message,
  action,
  dismissible = true,
  onDismiss,
  variant = "default",
  position = "top",
  className,
}: HudAnnouncementBannerProps) {
  const [isDismissed, setIsDismissed] = React.useState(false)

  const handleDismiss = () => {
    setIsDismissed(true)
    onDismiss?.()
  }

  if (isDismissed) return null

  const variantStyles = {
    default: "border-foreground/20 bg-background",
    info: "border-blue-500/30 bg-blue-500/10",
    success: "border-green-500/30 bg-green-500/10",
    warning: "border-yellow-500/30 bg-yellow-500/10",
    error: "border-red-500/30 bg-red-500/10",
  }

  return (
    <div
      className={cn(
        "fixed right-0 left-0 z-50 border-b backdrop-blur-sm",
        position === "top" ? "top-0" : "bottom-0",
        variantStyles[variant],
        className
      )}
    >
      <div className="container mx-auto flex items-center justify-between gap-4 px-4 py-3">
        <div className="flex flex-1 items-center gap-3">
          <div className="text-foreground text-sm">{message}</div>
        </div>

        <div className="flex items-center gap-2">
          {action}
          {dismissible && (
            <HudButton
              variant="ghost"
              size="icon"
              onClick={handleDismiss}
              className="h-6 w-6"
            >
              <X className="h-3 w-3" />
            </HudButton>
          )}
        </div>
      </div>
    </div>
  )
}
