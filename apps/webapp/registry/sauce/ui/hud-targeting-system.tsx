"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

interface HudTargetingSystemProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: number
  locked?: boolean
  tracking?: boolean
}

export function HudTargetingSystem({
  className,
  size = 200,
  locked = false,
  tracking = true,
  ...props
}: HudTargetingSystemProps) {
  const [rotation, setRotation] = React.useState(0)
  const [mousePos, setMousePos] = React.useState({ x: 0, y: 0 })
  const containerRef = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    if (!tracking) return

    const interval = setInterval(() => {
      setRotation((prev) => (prev + 1) % 360)
    }, 50)

    return () => clearInterval(interval)
  }, [tracking])

  React.useEffect(() => {
    if (!tracking) return

    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect()
        setMousePos({
          x: e.clientX - rect.left - rect.width / 2,
          y: e.clientY - rect.top - rect.height / 2,
        })
      }
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [tracking])

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative inline-flex items-center justify-center",
        className
      )}
      style={{ width: size, height: size }}
      {...props}
    >
      <svg className="absolute inset-0" width={size} height={size}>
        <defs>
          <filter id="glow">
            <feGaussianBlur stdDeviation="2" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Outer ring */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={size / 2 - 10}
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          opacity={0.3}
        />

        {/* Middle ring */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={size / 3}
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          opacity={0.4}
          strokeDasharray="4 4"
        />

        {/* Rotating brackets */}
        <g
          style={{
            transform: `rotate(${rotation}deg)`,
            transformOrigin: "center",
          }}
        >
          {[0, 90, 180, 270].map((angle) => (
            <g
              key={angle}
              style={{
                transform: `rotate(${angle}deg)`,
                transformOrigin: "center",
              }}
            >
              <line
                x1={size / 2}
                y1="10"
                x2={size / 2}
                y2="30"
                stroke="currentColor"
                strokeWidth="2"
              />
              <line
                x1={size / 2 - 10}
                y1="20"
                x2={size / 2 + 10}
                y2="20"
                stroke="currentColor"
                strokeWidth="2"
              />
            </g>
          ))}
        </g>

        {/* Corner brackets */}
        {[0, 90, 180, 270].map((angle) => {
          const rad = ((angle - 45) * Math.PI) / 180
          const distance = size / 2 - 20
          const x = size / 2 + distance * Math.cos(rad)
          const y = size / 2 + distance * Math.sin(rad)

          return (
            <g key={`corner-${angle}`}>
              <line
                x1={x - 8}
                y1={y}
                x2={x + 8}
                y2={y}
                stroke="currentColor"
                strokeWidth="1"
                opacity={0.6}
              />
              <line
                x1={x}
                y1={y - 8}
                x2={x}
                y2={y + 8}
                stroke="currentColor"
                strokeWidth="1"
                opacity={0.6}
              />
            </g>
          )
        })}

        {/* Crosshair */}
        <line
          x1={size / 2 - 40}
          y1={size / 2}
          x2={size / 2 - 10}
          y2={size / 2}
          stroke="currentColor"
          strokeWidth="1"
        />
        <line
          x1={size / 2 + 10}
          y1={size / 2}
          x2={size / 2 + 40}
          y2={size / 2}
          stroke="currentColor"
          strokeWidth="1"
        />
        <line
          x1={size / 2}
          y1={size / 2 - 40}
          x2={size / 2}
          y2={size / 2 - 10}
          stroke="currentColor"
          strokeWidth="1"
        />
        <line
          x1={size / 2}
          y1={size / 2 + 10}
          x2={size / 2}
          y2={size / 2 + 40}
          stroke="currentColor"
          strokeWidth="1"
        />

        {/* Center dot */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r="3"
          fill="currentColor"
          className={cn(locked && "animate-pulse")}
          filter={locked ? "url(#glow)" : undefined}
        />

        {/* Lock indicator */}
        {locked && (
          <>
            <circle
              cx={size / 2}
              cy={size / 2}
              r="20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              opacity={0.8}
            />
            <circle
              cx={size / 2}
              cy={size / 2}
              r="20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              opacity={0.4}
              className="animate-ping"
            />
          </>
        )}
      </svg>

      {/* Tracking marker */}
      {tracking && !locked && (
        <div
          className="pointer-events-none absolute h-4 w-4 transition-transform duration-100"
          style={{
            transform: `translate(${mousePos.x * 0.3}px, ${mousePos.y * 0.3}px)`,
          }}
        >
          <div className="border-foreground/60 h-full w-full border" />
        </div>
      )}
    </div>
  )
}
