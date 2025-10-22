"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

interface HudDataStreamItem {
  id: string
  label: string
  value: string | number
  trend?: "up" | "down" | "neutral"
  change?: number
}

interface HudDataStreamProps extends React.HTMLAttributes<HTMLDivElement> {
  items: HudDataStreamItem[]
  speed?: number
  pauseOnHover?: boolean
  direction?: "left" | "right"
}

export function HudDataStream({
  className,
  items,
  speed = 30,
  pauseOnHover = true,
  direction = "left",
  ...props
}: HudDataStreamProps) {
  const [isPaused, setIsPaused] = React.useState(false)

  const duplicatedItems = [...items, ...items, ...items]

  return (
    <div
      className={cn(
        "border-foreground/20 bg-foreground/5 relative overflow-hidden border-y",
        className
      )}
      onMouseEnter={() => pauseOnHover && setIsPaused(true)}
      onMouseLeave={() => pauseOnHover && setIsPaused(false)}
      {...props}
    >
      <div
        className={cn(
          "flex gap-8 py-3",
          !isPaused && "animate-scroll",
          direction === "right" && "animate-scroll-reverse"
        )}
        style={{
          animationDuration: `${speed}s`,
          animationPlayState: isPaused ? "paused" : "running",
        }}
      >
        {duplicatedItems.map((item, index) => (
          <div
            key={`${item.id}-${index}`}
            className="flex shrink-0 items-center gap-3 font-mono text-sm"
          >
            <span className="text-foreground/60">{item.label}</span>
            <span className="text-foreground font-bold">{item.value}</span>
            {item.trend && item.change !== undefined && (
              <span
                className={cn(
                  "text-xs",
                  item.trend === "up" && "text-green-500",
                  item.trend === "down" && "text-red-500",
                  item.trend === "neutral" && "text-foreground/40"
                )}
              >
                {item.trend === "up" && "↑"}
                {item.trend === "down" && "↓"}
                {item.trend === "neutral" && "→"}
                {Math.abs(item.change)}%
              </span>
            )}
            <span className="text-foreground/20">|</span>
          </div>
        ))}
      </div>

      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-33.333%);
          }
        }
        @keyframes scroll-reverse {
          0% {
            transform: translateX(-33.333%);
          }
          100% {
            transform: translateX(0);
          }
        }
        .animate-scroll {
          animation: scroll linear infinite;
        }
        .animate-scroll-reverse {
          animation: scroll-reverse linear infinite;
        }
      `}</style>
    </div>
  )
}
