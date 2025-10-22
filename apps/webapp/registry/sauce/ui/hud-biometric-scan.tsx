"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

interface HudBiometricScanProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: number
  type?: "fingerprint" | "face" | "iris"
  status?: "idle" | "scanning" | "success" | "error"
  progress?: number
  onComplete?: () => void
}

export function HudBiometricScan({
  className,
  size = 200,
  type = "fingerprint",
  status = "idle",
  progress = 0,
  onComplete,
  ...props
}: HudBiometricScanProps) {
  const [scanLine, setScanLine] = React.useState(0)

  React.useEffect(() => {
    if (status === "scanning") {
      const interval = setInterval(() => {
        setScanLine((prev) => {
          const next = prev + 2
          if (next >= 100) {
            clearInterval(interval)
            onComplete?.()
            return 100
          }
          return next
        })
      }, 20)

      return () => clearInterval(interval)
    } else {
      setScanLine(0)
    }
  }, [status, onComplete])

  return (
    <div
      className={cn(
        "relative inline-flex items-center justify-center",
        className
      )}
      style={{ width: size, height: size }}
      {...props}
    >
      {/* Background pattern */}
      <svg className="absolute inset-0" width={size} height={size}>
        <defs>
          <pattern
            id="biometric-grid"
            x="0"
            y="0"
            width="10"
            height="10"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="5" cy="5" r="0.5" fill="currentColor" opacity="0.2" />
          </pattern>
        </defs>

        {/* Grid background */}
        <rect width={size} height={size} fill="url(#biometric-grid)" />

        {/* Border */}
        <rect
          x="2"
          y="2"
          width={size - 4}
          height={size - 4}
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          opacity="0.3"
        />

        {/* Corner brackets */}
        {[
          [10, 10, 20, 10, 20, 20, 10, 20],
          [size - 10, 10, size - 20, 10, size - 20, 20, size - 10, 20],
          [10, size - 10, 20, size - 10, 20, size - 20, 10, size - 20],
          [
            size - 10,
            size - 10,
            size - 20,
            size - 10,
            size - 20,
            size - 20,
            size - 10,
            size - 20,
          ],
        ].map((coords, i) => (
          <g key={i}>
            <polyline
              points={`${coords[0]},${coords[1]} ${coords[2]},${coords[3]}`}
              stroke="currentColor"
              strokeWidth="2"
              fill="none"
            />
            <polyline
              points={`${coords[4]},${coords[5]} ${coords[6]},${coords[7]}`}
              stroke="currentColor"
              strokeWidth="2"
              fill="none"
            />
          </g>
        ))}

        {/* Scanning line */}
        {status === "scanning" && (
          <>
            <line
              x1="0"
              y1={(scanLine / 100) * size}
              x2={size}
              y2={(scanLine / 100) * size}
              stroke="currentColor"
              strokeWidth="2"
              opacity="0.8"
            />
            <line
              x1="0"
              y1={(scanLine / 100) * size}
              x2={size}
              y2={(scanLine / 100) * size}
              stroke="currentColor"
              strokeWidth="6"
              opacity="0.3"
              filter="blur(2px)"
            />
          </>
        )}

        {/* Progress ring */}
        {status === "scanning" && (
          <circle
            cx={size / 2}
            cy={size / 2}
            r={size / 3}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeDasharray={`${(progress / 100) * (2 * Math.PI * (size / 3))} ${2 * Math.PI * (size / 3)}`}
            transform={`rotate(-90 ${size / 2} ${size / 2})`}
            opacity="0.6"
          />
        )}

        {/* Success indicator */}
        {status === "success" && (
          <g>
            <circle
              cx={size / 2}
              cy={size / 2}
              r={size / 3}
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              opacity="0.6"
            />
            <polyline
              points={`${size / 2 - 20},${size / 2} ${size / 2 - 5},${size / 2 + 15} ${size / 2 + 20},${size / 2 - 15}`}
              stroke="currentColor"
              strokeWidth="3"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        )}

        {/* Error indicator */}
        {status === "error" && (
          <g>
            <circle
              cx={size / 2}
              cy={size / 2}
              r={size / 3}
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              opacity="0.6"
            />
            <line
              x1={size / 2 - 15}
              y1={size / 2 - 15}
              x2={size / 2 + 15}
              y2={size / 2 + 15}
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <line
              x1={size / 2 + 15}
              y1={size / 2 - 15}
              x2={size / 2 - 15}
              y2={size / 2 + 15}
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </g>
        )}
      </svg>

      {/* Center icon/text */}
      {status === "idle" && (
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <div className="text-foreground/60 font-mono text-xs tracking-wider uppercase">
            {type}
          </div>
        </div>
      )}

      {status === "scanning" && (
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <div className="text-foreground font-mono text-lg font-bold">
            {Math.round(progress)}%
          </div>
          <div className="text-foreground/60 font-mono text-[10px] tracking-wider uppercase">
            Analyzing
          </div>
        </div>
      )}
    </div>
  )
}
