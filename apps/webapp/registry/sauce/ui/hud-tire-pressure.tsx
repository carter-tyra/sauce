"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

export interface HudTirePressureProps
  extends React.HTMLAttributes<HTMLDivElement> {
  pressure?: number
  maxPressure?: number
  label?: string
}

export function HudTirePressure({
  className,
  pressure = 40,
  maxPressure = 50,
  label = "AVERAGE OF 40 PSI",
  ...props
}: HudTirePressureProps) {
  const percentage = (pressure / maxPressure) * 100
  const startAngle = 135
  const endAngle = 45
  const totalAngle = 360 - startAngle + endAngle
  const currentAngle = startAngle + (totalAngle * percentage) / 100

  return (
    <div className={cn("relative", className)} {...props}>
      <svg viewBox="0 0 200 200" className="h-full w-full">
        <defs>
          <filter id="tireShadow">
            <feGaussianBlur in="SourceAlpha" stdDeviation="2" />
            <feOffset dx="0" dy="2" result="offsetblur" />
            <feMerge>
              <feMergeNode />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Outer rim */}
        <circle
          cx="100"
          cy="100"
          r="85"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          opacity="0.3"
        />

        {/* Tire treads */}
        {Array.from({ length: 36 }).map((_, i) => {
          const angle = (i * 10 * Math.PI) / 180
          const innerRadius = 75
          const outerRadius = 85
          const x1 = 100 + Math.cos(angle) * innerRadius
          const y1 = 100 + Math.sin(angle) * innerRadius
          const x2 = 100 + Math.cos(angle) * outerRadius
          const y2 = 100 + Math.sin(angle) * outerRadius

          return (
            <line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="currentColor"
              strokeWidth="2"
              opacity="0.6"
            />
          )
        })}

        {/* Inner tire circle */}
        <circle
          cx="100"
          cy="100"
          r="70"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          opacity="0.2"
        />

        {/* Rim spokes */}
        <g opacity="0.4">
          {Array.from({ length: 5 }).map((_, i) => {
            const angle = ((i * 72 + 18) * Math.PI) / 180
            return (
              <g key={i}>
                <line
                  x1="100"
                  y1="100"
                  x2={100 + Math.cos(angle) * 60}
                  y2={100 + Math.sin(angle) * 60}
                  stroke="currentColor"
                  strokeWidth="6"
                  opacity="0.3"
                />
                <line
                  x1="100"
                  y1="100"
                  x2={100 + Math.cos(angle + 0.3) * 60}
                  y2={100 + Math.sin(angle + 0.3) * 60}
                  stroke="currentColor"
                  strokeWidth="6"
                  opacity="0.3"
                />
              </g>
            )
          })}
        </g>

        {/* Center hub */}
        <circle cx="100" cy="100" r="25" fill="currentColor" opacity="0.1" />
        <circle
          cx="100"
          cy="100"
          r="25"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          opacity="0.4"
        />
        <circle cx="100" cy="100" r="15" fill="currentColor" opacity="0.15" />

        {/* Logo placeholder */}
        <ellipse
          cx="100"
          cy="100"
          rx="12"
          ry="8"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          opacity="0.5"
          transform="rotate(30 100 100)"
        />

        {/* Pressure indicator marks */}
        {Array.from({ length: 11 }).map((_, i) => {
          const angle =
            ((startAngle + (i * totalAngle) / 10 - 90) * Math.PI) / 180
          const radius = 90
          const markLength = i % 2 === 0 ? 6 : 3
          const x1 = 100 + Math.cos(angle) * radius
          const y1 = 100 + Math.sin(angle) * radius
          const x2 = 100 + Math.cos(angle) * (radius + markLength)
          const y2 = 100 + Math.sin(angle) * (radius + markLength)

          return (
            <line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="currentColor"
              strokeWidth="1"
              opacity="0.4"
            />
          )
        })}

        {/* Pressure needle */}
        <g transform={`rotate(${currentAngle - 90} 100 100)`}>
          <line
            x1="100"
            y1="100"
            x2="100"
            y2="30"
            stroke="currentColor"
            strokeWidth="2"
            opacity="0.8"
          />
          <circle cx="100" cy="100" r="4" fill="currentColor" opacity="0.8" />
        </g>
      </svg>

      {label && (
        <div className="text-foreground/60 mt-2 text-center text-xs tracking-wider uppercase">
          {label}
        </div>
      )}
    </div>
  )
}
