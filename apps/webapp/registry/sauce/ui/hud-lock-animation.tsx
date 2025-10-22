"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

interface HudLockAnimationProps {
  size?: number
  locked?: boolean
  onToggle?: (locked: boolean, event: React.MouseEvent<HTMLDivElement>) => void
  type?: "mechanical" | "digital" | "combination"
  className?: string
}

export function HudLockAnimation({
  className,
  size = 200,
  locked = false,
  onToggle,
  type = "mechanical",
  ...props
}: HudLockAnimationProps) {
  const [isAnimating, setIsAnimating] = React.useState(false)
  const [rotation, setRotation] = React.useState(0)

  const handleToggle = (event: React.MouseEvent<HTMLDivElement>) => {
    setIsAnimating(true)
    onToggle?.(!locked, event)

    setTimeout(() => {
      setIsAnimating(false)
    }, 600)
  }

  React.useEffect(() => {
    if (isAnimating) {
      const interval = setInterval(() => {
        setRotation((prev) => (prev + 30) % 360)
      }, 50)

      return () => clearInterval(interval)
    }
  }, [isAnimating])

  return (
    <div
      className={cn(
        "relative inline-flex cursor-pointer items-center justify-center",
        className
      )}
      style={{ width: size, height: size }}
      onClick={(event) => handleToggle(event)}
      {...props}
    >
      <svg className="h-full w-full" width={size} height={size}>
        <defs>
          <filter id="glow-lock">
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {type === "mechanical" && (
          <g>
            {/* Outer ring */}
            <circle
              cx={size / 2}
              cy={size / 2}
              r={size / 2 - 10}
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              opacity="0.3"
            />

            {/* Inner mechanism */}
            <g
              style={{
                transform: `rotate(${isAnimating ? rotation : locked ? 0 : 180}deg)`,
                transformOrigin: "center",
                transition: isAnimating ? "none" : "transform 0.6s ease-out",
              }}
            >
              {/* Rotating segments */}
              {Array.from({ length: 6 }).map((_, i) => {
                const angle = (i * 60 * Math.PI) / 180
                const x1 = size / 2 + Math.cos(angle) * (size / 3)
                const y1 = size / 2 + Math.sin(angle) * (size / 3)
                const x2 = size / 2 + Math.cos(angle) * (size / 2 - 15)
                const y2 = size / 2 + Math.sin(angle) * (size / 2 - 15)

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

              {/* Center circle */}
              <circle
                cx={size / 2}
                cy={size / 2}
                r={size / 4}
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              />
            </g>

            {/* Lock indicator */}
            <g
              style={{
                transform: `scale(${locked ? 1 : 0})`,
                transformOrigin: "center",
                transition: "transform 0.3s ease-out",
              }}
            >
              <circle
                cx={size / 2}
                cy={size / 2}
                r="10"
                fill="currentColor"
                filter="url(#glow-lock)"
              />
            </g>

            {/* Unlock indicator */}
            {!locked && (
              <g
                style={{
                  transform: `scale(${locked ? 0 : 1})`,
                  transformOrigin: "center",
                  transition: "transform 0.3s ease-out",
                }}
              >
                <circle
                  cx={size / 2}
                  cy={size / 2}
                  r="15"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  opacity="0.6"
                />
              </g>
            )}
          </g>
        )}

        {type === "digital" && (
          <g>
            {/* Digital display frame */}
            <rect
              x={size / 4}
              y={size / 3}
              width={size / 2}
              height={size / 3}
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              opacity="0.3"
            />

            {/* Status bars */}
            {Array.from({ length: 4 }).map((_, i) => (
              <rect
                key={i}
                x={size / 4 + 10 + i * 25}
                y={size / 3 + 20}
                width="15"
                height="40"
                fill="currentColor"
                opacity={locked ? 0.8 : 0.2}
                className="transition-opacity duration-300"
                style={{
                  transitionDelay: `${i * 100}ms`,
                }}
              />
            ))}

            {/* Status text */}
            <text
              x={size / 2}
              y={size / 2 + 50}
              textAnchor="middle"
              className="font-mono text-xs uppercase"
              fill="currentColor"
              opacity="0.6"
            >
              {locked ? "Secured" : "Open"}
            </text>
          </g>
        )}

        {type === "combination" && (
          <g>
            {/* Dial rings */}
            {[0.7, 0.85, 1].map((scale, ringIndex) => (
              <circle
                key={ringIndex}
                cx={size / 2}
                cy={size / 2}
                r={(size / 2 - 20) * scale}
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                opacity={0.2 + ringIndex * 0.1}
              />
            ))}

            {/* Number markers */}
            {Array.from({ length: 12 }).map((_, i) => {
              const angle = ((i * 30 - 90) * Math.PI) / 180
              const x = size / 2 + Math.cos(angle) * (size / 2 - 30)
              const y = size / 2 + Math.sin(angle) * (size / 2 - 30)

              return (
                <g key={i}>
                  <circle
                    cx={x}
                    cy={y}
                    r="3"
                    fill="currentColor"
                    opacity="0.4"
                  />
                </g>
              )
            })}

            {/* Rotating pointer */}
            <g
              style={{
                transform: `rotate(${isAnimating ? rotation * 3 : locked ? 0 : 180}deg)`,
                transformOrigin: "center",
                transition: isAnimating ? "none" : "transform 0.8s ease-out",
              }}
            >
              <line
                x1={size / 2}
                y1={size / 2}
                x2={size / 2}
                y2={size / 2 - size / 3}
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </g>
          </g>
        )}

        {/* Corner brackets */}
        {[
          [10, 10],
          [size - 10, 10],
          [10, size - 10],
          [size - 10, size - 10],
        ].map(([x, y], i) => (
          <g key={i}>
            <line
              x1={x}
              y1={y}
              x2={i % 2 === 0 ? x + 15 : x - 15}
              y2={y}
              stroke="currentColor"
              strokeWidth="2"
              opacity="0.4"
            />
            <line
              x1={x}
              y1={y}
              x2={x}
              y2={i < 2 ? y + 15 : y - 15}
              stroke="currentColor"
              strokeWidth="2"
              opacity="0.4"
            />
          </g>
        ))}
      </svg>
    </div>
  )
}
