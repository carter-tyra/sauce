"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

export interface HudChatMessageProps
  extends React.HTMLAttributes<HTMLDivElement> {
  role: "user" | "assistant" | "system"
  content: string
  timestamp?: string
  avatar?: React.ReactNode
  corners?: boolean
  glow?: boolean
}

const HudChatMessage = React.forwardRef<HTMLDivElement, HudChatMessageProps>(
  (
    {
      className,
      role,
      content,
      timestamp,
      avatar,
      corners = true,
      glow = false,
      ...props
    },
    ref
  ) => {
    const isUser = role === "user"
    const isSystem = role === "system"

    return (
      <div
        ref={ref}
        className={cn(
          "animate-in fade-in slide-in-from-bottom-2 flex gap-3 duration-300",
          isUser && "flex-row-reverse",
          className
        )}
        {...props}
      >
        {/* Avatar */}
        {avatar && <div className="flex-shrink-0">{avatar}</div>}

        {/* Message Content */}
        <div
          className={cn(
            "flex max-w-[80%] flex-col gap-1",
            isUser && "items-end"
          )}
        >
          {/* Message Bubble */}
          <div
            className={cn(
              "border-2 px-4 py-3 font-mono text-sm",
              isSystem
                ? "border-hud-border bg-hud-bg/50 text-hud-text-secondary text-center"
                : isUser
                  ? "border-hud-accent bg-hud-accent/5 text-hud-text"
                  : "border-hud-border bg-hud-bg text-hud-text",
              corners && !isSystem && "hud-corners",
              glow && isUser && "shadow-[0_0_10px_rgba(255,255,255,0.1)]"
            )}
          >
            {content}
          </div>

          {/* Timestamp */}
          {timestamp && (
            <span className="text-hud-text-secondary px-2 font-mono text-xs">
              {timestamp}
            </span>
          )}
        </div>
      </div>
    )
  }
)
HudChatMessage.displayName = "HudChatMessage"

export { HudChatMessage }
