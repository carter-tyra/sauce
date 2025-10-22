"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

export interface HudTimelineEvent {
  date: string
  intensity: number // 0-1
}

interface HudTimelineProps extends React.HTMLAttributes<HTMLDivElement> {
  events: HudTimelineEvent[]
  height?: number
}

const HudTimeline = React.forwardRef<HTMLDivElement, HudTimelineProps>(
  ({ className, events, height = 60, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn("relative w-full font-mono", className)}
        {...props}
      >
        <div
          className="flex items-end justify-between gap-1"
          style={{ height }}
        >
          {events.map((event, i) => (
            <div key={i} className="flex flex-1 flex-col items-center gap-1">
              <div
                className={cn(
                  "w-full transition-all",
                  event.intensity > 0.7
                    ? "bg-foreground"
                    : event.intensity > 0.4
                      ? "bg-foreground/60"
                      : "bg-foreground/30"
                )}
                style={{ height: `${event.intensity * 100}%` }}
              />
              <span className="text-muted-foreground text-[8px] whitespace-nowrap">
                {event.date}
              </span>
            </div>
          ))}
        </div>
      </div>
    )
  }
)
HudTimeline.displayName = "HudTimeline"

export { HudTimeline }
