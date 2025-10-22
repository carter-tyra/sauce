"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

export interface HudGlobeThreeProps
  extends React.HTMLAttributes<HTMLDivElement> {
  markers?: Array<{
    lat: number
    lng: number
    label?: string
    color?: string
    pulse?: boolean
  }>
  autoRotate?: boolean
  rotationSpeed?: number
}

export function HudGlobeThree({
  className,
  markers = [],
  autoRotate = true,
  rotationSpeed = 0.001,
  ...props
}: HudGlobeThreeProps) {
  const containerRef = React.useRef<HTMLDivElement>(null)
  const [rotation, setRotation] = React.useState(0)

  React.useEffect(() => {
    if (!autoRotate) return

    const interval = setInterval(() => {
      setRotation((prev) => prev + rotationSpeed * 100)
    }, 16)

    return () => clearInterval(interval)
  }, [autoRotate, rotationSpeed])

  // Convert lat/lng to 3D coordinates (simplified)
  const latLngToXY = (lat: number, lng: number, radius: number) => {
    const phi = ((90 - lat) * Math.PI) / 180
    const theta = ((lng + 180 + rotation) * Math.PI) / 180

    const x = radius * Math.sin(phi) * Math.cos(theta)
    const y = radius * Math.cos(phi)
    const z = radius * Math.sin(phi) * Math.sin(theta)

    return { x, y, z, visible: z > 0 }
  }

  const globeRadius = 250
  const viewportSize = 600

  // Generate particle grid
  const particles = React.useMemo(() => {
    const points = []
    const latLines = 36
    const lngLines = 72

    for (let i = 0; i < latLines; i++) {
      for (let j = 0; j < lngLines; j++) {
        const lat = -90 + (180 / latLines) * i
        const lng = -180 + (360 / lngLines) * j
        points.push({ lat, lng })
      }
    }
    return points
  }, [])

  return (
    <div
      ref={containerRef}
      className={cn("relative overflow-hidden", className)}
      style={{ width: viewportSize, height: viewportSize }}
      {...props}
    >
      <svg
        width={viewportSize}
        height={viewportSize}
        viewBox={`0 0 ${viewportSize} ${viewportSize}`}
        className="absolute inset-0"
      >
        <defs>
          <radialGradient id="globeGradient" cx="30%" cy="30%">
            <stop offset="0%" stopColor="currentColor" stopOpacity="0.3" />
            <stop offset="50%" stopColor="currentColor" stopOpacity="0.15" />
            <stop offset="100%" stopColor="currentColor" stopOpacity="0.05" />
          </radialGradient>

          <filter id="glow">
            <feGaussianBlur stdDeviation="2" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Globe sphere */}
        <circle
          cx={viewportSize / 2}
          cy={viewportSize / 2}
          r={globeRadius}
          fill="url(#globeGradient)"
          stroke="currentColor"
          strokeWidth="0.5"
          opacity="0.4"
        />

        {/* Particle grid */}
        {particles.map((point, i) => {
          const pos = latLngToXY(point.lat, point.lng, globeRadius)
          if (!pos.visible) return null

          const x = viewportSize / 2 + pos.x
          const y = viewportSize / 2 - pos.y
          const opacity = Math.max(0.1, pos.z / globeRadius)

          return (
            <circle
              key={i}
              cx={x}
              cy={y}
              r="0.8"
              fill="currentColor"
              opacity={opacity * 0.6}
            />
          )
        })}

        {/* Latitude lines */}
        {[-60, -30, 0, 30, 60].map((lat) => {
          const radius =
            Math.sin(((90 - Math.abs(lat)) * Math.PI) / 180) * globeRadius
          const y =
            viewportSize / 2 -
            Math.cos(((90 - lat) * Math.PI) / 180) * globeRadius

          return (
            <ellipse
              key={lat}
              cx={viewportSize / 2}
              cy={y}
              rx={radius}
              ry={radius * 0.15}
              fill="none"
              stroke="currentColor"
              strokeWidth="0.5"
              opacity="0.2"
            />
          )
        })}

        {/* Prime meridian */}
        <ellipse
          cx={viewportSize / 2}
          cy={viewportSize / 2}
          rx="2"
          ry={globeRadius}
          fill="none"
          stroke="currentColor"
          strokeWidth="0.5"
          opacity="0.2"
          transform={`rotate(${rotation} ${viewportSize / 2} ${viewportSize / 2})`}
        />

        {/* Markers */}
        {markers.map(
          (
            marker: {
              lat: number
              lng: number
              label?: string
              color?: string
              pulse?: boolean
            },
            i: number
          ) => {
            const pos = latLngToXY(marker.lat, marker.lng, globeRadius + 5)
            if (!pos.visible) return null

            const x = viewportSize / 2 + pos.x
            const y = viewportSize / 2 - pos.y

            return (
              <g key={i}>
                {marker.pulse && (
                  <circle
                    cx={x}
                    cy={y}
                    r="8"
                    fill="none"
                    stroke={marker.color || "#ef4444"}
                    strokeWidth="1"
                    opacity="0.6"
                    className="animate-ping"
                  />
                )}
                <circle
                  cx={x}
                  cy={y}
                  r="4"
                  fill={marker.color || "#ef4444"}
                  filter="url(#glow)"
                />
                {marker.label && (
                  <text
                    x={x}
                    y={y - 12}
                    fill="currentColor"
                    fontSize="10"
                    textAnchor="middle"
                    opacity="0.8"
                  >
                    {marker.label}
                  </text>
                )}
              </g>
            )
          }
        )}

        {/* Atmosphere glow */}
        <circle
          cx={viewportSize / 2}
          cy={viewportSize / 2}
          r={globeRadius + 15}
          fill="none"
          stroke="currentColor"
          strokeWidth="20"
          opacity="0.03"
        />
      </svg>
    </div>
  )
}
