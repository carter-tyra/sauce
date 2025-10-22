"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

interface RadarBlip {
  id: string
  angle: number
  distance: number
  label?: string
  pulse?: boolean
}

interface HudRadarScanProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: number
  blips?: RadarBlip[]
  scanSpeed?: number
  rings?: number
  showLabels?: boolean
}

export function HudRadarScan({
  className,
  size = 300,
  blips = [],
  scanSpeed = 3,
  rings = 4,
  showLabels = true,
  ...props
}: HudRadarScanProps) {
  const [rotation, setRotation] = React.useState(0)

  React.useEffect(() => {
    const interval = setInterval(
      () => {
        setRotation((prev) => (prev + 1) % 360)
      },
      1000 / (scanSpeed * 6)
    )

    return () => clearInterval(interval)
  }, [scanSpeed])

  return (
    <div
      className={cn(
        "relative inline-flex items-center justify-center",
        className
      )}
      style={{ width: size, height: size }}
      {...props}
    >
      {/* Background circles */}
      <svg className="absolute inset-0" width={size} height={size}>
        <defs>
          <radialGradient id="radar-fade">
            <stop offset="0%" stopColor="currentColor" stopOpacity="0.1" />
            <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Rings */}
        {Array.from({ length: rings }).map((_, i) => (
          <circle
            key={i}
            cx={size / 2}
            cy={size / 2}
            r={((size / 2) * (i + 1)) / rings}
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            opacity={0.2}
          />
        ))}

        {/* Cross lines */}
        <line
          x1={size / 2}
          y1="0"
          x2={size / 2}
          y2={size}
          stroke="currentColor"
          strokeWidth="1"
          opacity={0.2}
        />
        <line
          x1="0"
          y1={size / 2}
          x2={size}
          y2={size / 2}
          stroke="currentColor"
          strokeWidth="1"
          opacity={0.2}
        />

        {/* Scan line with gradient */}
        <g
          style={{
            transform: `rotate(${rotation}deg)`,
            transformOrigin: "center",
          }}
        >
          <line
            x1={size / 2}
            y1={size / 2}
            x2={size / 2}
            y2="0"
            stroke="url(#radar-fade)"
            strokeWidth="2"
          />
          <line
            x1={size / 2}
            y1={size / 2}
            x2={size / 2}
            y2="0"
            stroke="currentColor"
            strokeWidth="2"
            opacity={0.8}
          />
        </g>

        {/* Blips */}
        {blips.map((blip) => {
          const radius = (size / 2) * blip.distance
          const angle = (blip.angle * Math.PI) / 180
          const x = size / 2 + radius * Math.sin(angle)
          const y = size / 2 - radius * Math.cos(angle)

          return (
            <g key={blip.id}>
              <circle
                cx={x}
                cy={y}
                r="4"
                fill="currentColor"
                className={cn(blip.pulse && "animate-pulse")}
              />
              {blip.pulse && (
                <circle
                  cx={x}
                  cy={y}
                  r="8"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                  opacity={0.5}
                  className="animate-ping"
                />
              )}
            </g>
          )
        })}
      </svg>

      {/* Labels */}
      {showLabels &&
        blips.map((blip) => {
          if (!blip.label) return null
          const radius = (size / 2) * blip.distance
          const angle = (blip.angle * Math.PI) / 180
          const x = size / 2 + radius * Math.sin(angle)
          const y = size / 2 - radius * Math.cos(angle)

          return (
            <div
              key={`${blip.id}-label`}
              className="text-foreground pointer-events-none absolute font-mono text-[10px]"
              style={{
                left: x + 8,
                top: y - 6,
              }}
            >
              {blip.label}
            </div>
          )
        })}

      {/* Center dot */}
      <div className="bg-foreground absolute top-1/2 left-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full" />
    </div>
  )
}
