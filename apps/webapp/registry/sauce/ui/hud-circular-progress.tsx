"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

interface ProgressRing {
  value: number
  max: number
  label?: string
  color?: string
}

interface HudCircularProgressProps
  extends React.HTMLAttributes<HTMLDivElement> {
  rings: ProgressRing[]
  size?: number
  strokeWidth?: number
  showValues?: boolean
  animate?: boolean
}

export function HudCircularProgress({
  className,
  rings,
  size = 200,
  strokeWidth = 12,
  showValues = true,
  animate = true,
  ...props
}: HudCircularProgressProps) {
  const [animatedValues, setAnimatedValues] = React.useState<number[]>(
    rings.map(() => 0)
  )

  React.useEffect(() => {
    if (!animate) {
      setAnimatedValues(rings.map((r) => r.value))
      return
    }

    const duration = 1000
    const steps = 60
    const stepDuration = duration / steps

    let currentStep = 0

    const interval = setInterval(() => {
      currentStep++
      const progress = Math.min(currentStep / steps, 1)

      setAnimatedValues(rings.map((ring) => ring.value * progress))

      if (progress >= 1) {
        clearInterval(interval)
      }
    }, stepDuration)

    return () => clearInterval(interval)
  }, [rings, animate])

  const center = size / 2
  const totalRings = rings.length
  const spacing = 4

  return (
    <div
      className={cn(
        "relative inline-flex items-center justify-center",
        className
      )}
      style={{ width: size, height: size }}
      {...props}
    >
      <svg className="h-full w-full -rotate-90" width={size} height={size}>
        {rings.map((ring, index) => {
          const radius =
            center - strokeWidth / 2 - index * (strokeWidth + spacing)
          const circumference = 2 * Math.PI * radius
          const progress = (animatedValues[index] / ring.max) * 100
          const strokeDashoffset =
            circumference - (progress / 100) * circumference

          return (
            <g key={index}>
              {/* Background circle */}
              <circle
                cx={center}
                cy={center}
                r={radius}
                fill="none"
                stroke="currentColor"
                strokeWidth={strokeWidth}
                opacity={0.1}
              />
              {/* Progress circle */}
              <circle
                cx={center}
                cy={center}
                r={radius}
                fill="none"
                stroke={ring.color || "currentColor"}
                strokeWidth={strokeWidth}
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                className="transition-all duration-300 ease-out"
              />
            </g>
          )
        })}
      </svg>

      {/* Center content */}
      {showValues && (
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          {rings.map((ring, index) => (
            <div key={index} className="text-center">
              <div className="text-foreground font-mono text-lg font-bold">
                {Math.round(animatedValues[index])}
              </div>
              {ring.label && (
                <div className="text-foreground/60 font-mono text-[10px]">
                  {ring.label}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
