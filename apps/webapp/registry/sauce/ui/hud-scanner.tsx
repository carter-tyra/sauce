"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

interface HudScannerProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: number
  scanning?: boolean
  detected?: Array<{ x: number; y: number; label?: string }>
  scanSpeed?: number
}

const HudScanner = React.forwardRef<HTMLDivElement, HudScannerProps>(
  ({ className, size = 200, scanning = true, detected = [], scanSpeed = 2, ...props }, ref) => {
    const [rotation, setRotation] = React.useState(0)

    React.useEffect(() => {
      if (!scanning) return

      const interval = setInterval(
        () => {
          setRotation((prev) => (prev + 1) % 360)
        },
        1000 / (scanSpeed * 10),
      )

      return () => clearInterval(interval)
    }, [scanning, scanSpeed])

    return (
      <div
        ref={ref}
        className={cn("relative flex items-center justify-center", className)}
        style={{ width: size, height: size }}
        {...props}
      >
        {/* Outer circle */}
        <div className="absolute inset-0 border-2 border-foreground/30 rounded-full" />

        {/* Middle circles */}
        <div className="absolute inset-[15%] border border-foreground/20 rounded-full" />
        <div className="absolute inset-[30%] border border-foreground/15 rounded-full" />
        <div className="absolute inset-[45%] border border-foreground/10 rounded-full" />

        {/* Crosshairs */}
        <div className="absolute w-full h-[1px] bg-foreground/20" />
        <div className="absolute h-full w-[1px] bg-foreground/20" />

        {/* Scanning beam */}
        {scanning && (
          <div
            className="absolute inset-0 origin-center transition-transform duration-100"
            style={{ transform: `rotate(${rotation}deg)` }}
          >
            <div
              className="absolute top-1/2 left-1/2 w-1/2 h-[2px] origin-left"
              style={{
                background: "linear-gradient(to right, rgba(255,255,255,0.6), transparent)",
              }}
            />
          </div>
        )}

        {/* Detected points */}
        {detected.map((point, i) => {
          const x = (point.x / 100) * size - size / 2
          const y = (point.y / 100) * size - size / 2

          return (
            <div
              key={i}
              className="absolute"
              style={{
                left: "50%",
                top: "50%",
                transform: `translate(${x}px, ${y}px)`,
              }}
            >
              <div className="relative">
                <div className="w-2 h-2 bg-foreground rounded-full animate-pulse" />
                <div className="absolute inset-0 w-2 h-2 bg-foreground rounded-full animate-ping" />
                {point.label && (
                  <div className="absolute left-3 top-0 text-[10px] font-mono whitespace-nowrap bg-background/80 px-1 border border-foreground/30">
                    {point.label}
                  </div>
                )}
              </div>
            </div>
          )
        })}

        {/* Center dot */}
        <div className="absolute w-1 h-1 bg-foreground rounded-full" />
      </div>
    )
  },
)
HudScanner.displayName = "HudScanner"

export { HudScanner }
