"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

interface HudGlobeProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: number
  animated?: boolean
  markers?: Array<{ lat: number; lng: number; label?: string }>
}

const HudGlobe = React.forwardRef<HTMLDivElement, HudGlobeProps>(
  ({ className, size = 400, animated = true, markers = [], ...props }, ref) => {
    const [rotation, setRotation] = React.useState(0)

    React.useEffect(() => {
      if (!animated) return
      const interval = setInterval(() => {
        setRotation((prev) => (prev + 0.2) % 360)
      }, 50)
      return () => clearInterval(interval)
    }, [animated])

    // Simplified world map coordinates (continents outline)
    const continents = [
      // North America
      "M 80,60 Q 70,50 85,45 Q 95,40 105,45 Q 115,50 120,60 Q 125,70 120,80 Q 115,90 105,95 Q 95,100 85,95 Q 75,90 80,80 Z",
      // South America
      "M 110,110 Q 105,100 110,95 Q 115,90 120,95 Q 125,100 125,110 Q 125,120 120,130 Q 115,140 110,135 Q 105,130 110,120 Z",
      // Europe
      "M 180,50 Q 175,45 180,40 Q 185,35 190,40 Q 195,45 195,50 Q 195,55 190,60 Q 185,65 180,60 Z",
      // Africa
      "M 185,70 Q 180,65 185,60 Q 190,55 195,60 Q 200,65 200,75 Q 200,85 195,95 Q 190,105 185,100 Q 180,95 185,85 Z",
      // Asia
      "M 220,45 Q 215,40 220,35 Q 230,30 240,35 Q 250,40 255,50 Q 260,60 255,70 Q 250,80 240,85 Q 230,90 220,85 Q 215,80 220,70 Z",
      // Australia
      "M 260,110 Q 255,105 260,100 Q 265,95 270,100 Q 275,105 275,110 Q 275,115 270,120 Q 265,125 260,120 Z",
    ]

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
          viewBox="0 0 400 400"
          className="text-foreground"
        >
          {/* Outer circle */}
          <circle
            cx="200"
            cy="200"
            r="180"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.3"
          />
          <circle
            cx="200"
            cy="200"
            r="175"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.5"
            opacity="0.2"
          />

          {/* Latitude lines */}
          {[0, 30, 60, 90, 120, 150, 180].map((offset) => (
            <ellipse
              key={`lat-${offset}`}
              cx="200"
              cy="200"
              rx="175"
              ry={Math.abs(90 - offset) * 1.5}
              fill="none"
              stroke="currentColor"
              strokeWidth="0.5"
              opacity="0.15"
            />
          ))}

          {/* Longitude lines */}
          {[0, 30, 60, 90, 120, 150].map((angle) => (
            <ellipse
              key={`lng-${angle}`}
              cx="200"
              cy="200"
              rx={Math.abs(Math.cos((angle * Math.PI) / 180)) * 175}
              ry="175"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.5"
              opacity="0.15"
              transform={`rotate(${angle + rotation} 200 200)`}
            />
          ))}

          {/* Continents (simplified wireframe) */}
          <g transform={`rotate(${rotation} 200 200)`} opacity="0.4">
            {continents.map((path, i) => (
              <path
                key={`continent-${i}`}
                d={path}
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
              />
            ))}
          </g>

          {/* Grid overlay */}
          <g opacity="0.1">
            {Array.from({ length: 20 }).map((_, i) => (
              <line
                key={`h-${i}`}
                x1="20"
                y1={20 + i * 18}
                x2="380"
                y2={20 + i * 18}
                stroke="currentColor"
                strokeWidth="0.5"
              />
            ))}
            {Array.from({ length: 20 }).map((_, i) => (
              <line
                key={`v-${i}`}
                x1={20 + i * 18}
                y1="20"
                x2={20 + i * 18}
                y2="380"
                stroke="currentColor"
                strokeWidth="0.5"
              />
            ))}
          </g>

          {/* Markers */}
          {markers.map((marker, i) => {
            const x = 200 + marker.lng * 1.5
            const y = 200 - marker.lat * 1.5
            return (
              <g key={`marker-${i}`}>
                <circle
                  cx={x}
                  cy={y}
                  r="4"
                  fill="hsl(var(--destructive))"
                  opacity="0.8"
                />
                <circle
                  cx={x}
                  cy={y}
                  r="8"
                  fill="none"
                  stroke="hsl(var(--destructive))"
                  strokeWidth="1"
                  opacity="0.5"
                >
                  <animate
                    attributeName="r"
                    from="8"
                    to="16"
                    dur="2s"
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="opacity"
                    from="0.5"
                    to="0"
                    dur="2s"
                    repeatCount="indefinite"
                  />
                </circle>
              </g>
            )
          })}
        </svg>
      </div>
    )
  }
)
HudGlobe.displayName = "HudGlobe"

export { HudGlobe }
