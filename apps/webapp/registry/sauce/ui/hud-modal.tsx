"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

export interface HudModalProps {
  open: boolean
  onClose: () => void
  title?: string
  children: React.ReactNode
  footer?: React.ReactNode
  corners?: boolean
  glow?: boolean
}

const HudModal: React.FC<HudModalProps> = ({
  open,
  onClose,
  title,
  children,
  footer,
  corners = true,
  glow = false,
}) => {
  React.useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }
    return () => {
      document.body.style.overflow = "unset"
    }
  }, [open])

  if (!open) return null

  return (
    <div className="animate-in fade-in fixed inset-0 z-50 flex items-center justify-center duration-200">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div
        className={cn(
          "relative flex max-h-[90vh] w-full max-w-2xl flex-col",
          "border-hud-border bg-hud-bg border-2",
          "animate-in zoom-in-95 duration-200",
          corners && "hud-corners",
          glow && "shadow-[0_0_30px_rgba(255,255,255,0.2)]"
        )}
      >
        {/* Header */}
        {title && (
          <div className="border-hud-border flex items-center justify-between border-b-2 p-4">
            <h2 className="text-hud-text font-mono text-lg tracking-wider uppercase">
              {title}
            </h2>
            <button
              onClick={onClose}
              className="border-hud-border hover:border-hud-accent text-hud-text hover:text-hud-accent h-8 w-8 border-2 transition-colors"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                className="mx-auto"
              >
                <path
                  d="M2 2L14 14M14 2L2 14"
                  stroke="currentColor"
                  strokeWidth="2"
                />
              </svg>
            </button>
          </div>
        )}

        {/* Content */}
        <div className="text-hud-text flex-1 overflow-y-auto p-6 font-mono text-sm">
          {children}
        </div>

        {/* Footer */}
        {footer && (
          <div className="border-hud-border border-t-2 p-4">{footer}</div>
        )}
      </div>
    </div>
  )
}

export { HudModal }
