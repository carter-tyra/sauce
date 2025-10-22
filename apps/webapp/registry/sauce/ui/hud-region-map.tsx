"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

interface HudRegionMapProps extends React.HTMLAttributes<HTMLDivElement> {
  region: "usa" | "africa" | "europe" | "asia"
  size?: number
  marker?: { x: number; y: number; label?: string }
}

const HudRegionMap = React.forwardRef<HTMLDivElement, HudRegionMapProps>(
  ({ className, region, size = 200, marker, ...props }, ref) => {
    const regionPaths = {
      usa: "M 20,60 L 40,50 L 60,45 L 80,50 L 100,55 L 120,50 L 140,55 L 160,60 L 170,70 L 175,85 L 170,100 L 160,110 L 140,115 L 120,120 L 100,125 L 80,130 L 60,125 L 40,115 L 25,100 L 20,85 Z",
      africa:
        "M 80,30 L 100,25 L 120,30 L 130,40 L 135,55 L 140,70 L 140,90 L 135,110 L 125,130 L 110,145 L 90,150 L 70,145 L 55,130 L 45,110 L 40,90 L 40,70 L 45,50 L 60,35 Z",
      europe:
        "M 40,60 L 60,50 L 80,45 L 100,50 L 120,55 L 140,60 L 150,70 L 155,85 L 150,100 L 140,110 L 120,115 L 100,120 L 80,115 L 60,105 L 45,90 L 40,75 Z",
      asia: "M 30,50 L 60,40 L 90,35 L 120,40 L 150,50 L 170,65 L 180,85 L 175,105 L 160,120 L 140,130 L 110,135 L 80,130 L 50,120 L 30,100 L 25,80 L 30,65 Z",
    }

    return (
      <div
        ref={ref}
        className={cn("relative flex items-center justify-center", className)}
        style={{ width: size, height: size }}
        {...props}
      >
        <svg
          width={size}
          height={size}
          viewBox="0 0 200 200"
          className="text-foreground"
        >
          {/* Grid background */}
          <g opacity="0.1">
            {Array.from({ length: 10 }).map((_, i) => (
              <line
                key={`h-${i}`}
                x1="0"
                y1={i * 20}
                x2="200"
                y2={i * 20}
                stroke="currentColor"
                strokeWidth="0.5"
              />
            ))}
            {Array.from({ length: 10 }).map((_, i) => (
              <line
                key={`v-${i}`}
                x1={i * 20}
                y1="0"
                x2={i * 20}
                y2="200"
                stroke="currentColor"
                strokeWidth="0.5"
              />
            ))}
          </g>

          {/* Region outline */}
          <path
            d={regionPaths[region]}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            opacity="0.6"
          />

          {/* Internal grid lines */}
          <path
            d={regionPaths[region]}
            fill="none"
            stroke="currentColor"
            strokeWidth="0.5"
            opacity="0.3"
          />

          {/* Marker */}
          {marker && (
            <g>
              <circle
                cx={marker.x}
                cy={marker.y}
                r="5"
                fill="hsl(var(--destructive))"
                opacity="0.9"
              />
              <circle
                cx={marker.x}
                cy={marker.y}
                r="10"
                fill="none"
                stroke="hsl(var(--destructive))"
                strokeWidth="1.5"
                opacity="0.6"
              >
                <animate
                  attributeName="r"
                  from="10"
                  to="20"
                  dur="2s"
                  repeatCount="indefinite"
                />
                <animate
                  attributeName="opacity"
                  from="0.6"
                  to="0"
                  dur="2s"
                  repeatCount="indefinite"
                />
              </circle>
              <line
                x1={marker.x}
                y1={marker.y - 15}
                x2={marker.x}
                y2={marker.y - 5}
                stroke="hsl(var(--destructive))"
                strokeWidth="1"
              />
              <line
                x1={marker.x}
                y1={marker.y + 5}
                x2={marker.x}
                y2={marker.y + 15}
                stroke="hsl(var(--destructive))"
                strokeWidth="1"
              />
              <line
                x1={marker.x - 15}
                y1={marker.y}
                x2={marker.x - 5}
                y2={marker.y}
                stroke="hsl(var(--destructive))"
                strokeWidth="1"
              />
              <line
                x1={marker.x + 5}
                y1={marker.y}
                x2={marker.x + 15}
                y2={marker.y}
                stroke="hsl(var(--destructive))"
                strokeWidth="1"
              />
            </g>
          )}
        </svg>
      </div>
    )
  }
)
HudRegionMap.displayName = "HudRegionMap"

export { HudRegionMap }
