"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

export interface TimelineEvent {
  id: string
  title: string
  description?: string
  timestamp: string | Date
  icon?: React.ReactNode
  variant?: "default" | "success" | "warning" | "error"
}

export interface HudTimelineVerticalProps {
  events: TimelineEvent[]
  orientation?: "left" | "right" | "alternating"
  className?: string
}

export function HudTimelineVertical({
  events,
  orientation = "left",
  className,
}: HudTimelineVerticalProps) {
  const getVariantColor = (variant?: TimelineEvent["variant"]) => {
    switch (variant) {
      case "success":
        return "border-green-500 bg-green-500/20"
      case "warning":
        return "border-yellow-500 bg-yellow-500/20"
      case "error":
        return "border-red-500 bg-red-500/20"
      default:
        return "border-foreground bg-foreground/20"
    }
  }

  const formatTimestamp = (timestamp: string | Date) => {
    const date = typeof timestamp === "string" ? new Date(timestamp) : timestamp
    return date.toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  return (
    <div className={cn("relative", className)}>
      {/* Vertical Line */}
      <div
        className={cn(
          "bg-foreground/20 absolute top-0 bottom-0 w-px",
          orientation === "left" && "left-[19px]",
          orientation === "right" && "right-[19px]",
          orientation === "alternating" && "left-1/2 -translate-x-1/2"
        )}
      />

      {/* Events */}
      <div className="space-y-8">
        {events.map((event, index) => {
          const isLeft =
            orientation === "left" ||
            (orientation === "alternating" && index % 2 === 0)

          return (
            <div
              key={event.id}
              className={cn(
                "relative flex gap-4",
                orientation === "alternating" && !isLeft && "flex-row-reverse"
              )}
            >
              {/* Timeline Dot */}
              <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center">
                <div
                  className={cn(
                    "flex h-full w-full items-center justify-center rounded-full border-2",
                    getVariantColor(event.variant)
                  )}
                >
                  {event.icon || (
                    <div className="bg-foreground h-2 w-2 rounded-full" />
                  )}
                </div>
              </div>

              {/* Content */}
              <div
                className={cn(
                  "flex-1 pb-8",
                  orientation === "alternating" && "max-w-[calc(50%-2rem)]"
                )}
              >
                <div className="border-foreground/20 bg-background hover:border-foreground/40 border p-4 transition-colors">
                  <div className="mb-2 flex items-start justify-between gap-4">
                    <h3 className="text-foreground font-mono text-sm tracking-wider uppercase">
                      {event.title}
                    </h3>
                  </div>
                  {event.description && (
                    <p className="text-foreground/80 mb-2 text-sm">
                      {event.description}
                    </p>
                  )}
                  <time className="text-foreground/60 font-mono text-xs">
                    {formatTimestamp(event.timestamp)}
                  </time>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
