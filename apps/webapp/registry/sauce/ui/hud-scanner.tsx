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
  (
    {
      className,
      size = 200,
      scanning = true,
      detected = [],
      scanSpeed = 2,
      ...props
    },
    ref
  ) => {
    const [rotation, setRotation] = React.useState(0)

    React.useEffect(() => {
      if (!scanning) return

      const interval = setInterval(
        () => {
          setRotation((prev) => (prev + 1) % 360)
        },
        1000 / (scanSpeed * 10)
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
        <div className="border-foreground/30 absolute inset-0 rounded-full border-2" />

        {/* Middle circles */}
        <div className="border-foreground/20 absolute inset-[15%] rounded-full border" />
        <div className="border-foreground/15 absolute inset-[30%] rounded-full border" />
        <div className="border-foreground/10 absolute inset-[45%] rounded-full border" />

        {/* Crosshairs */}
        <div className="bg-foreground/20 absolute h-[1px] w-full" />
        <div className="bg-foreground/20 absolute h-full w-[1px]" />

        {/* Scanning beam */}
        {scanning && (
          <div
            className="absolute inset-0 origin-center transition-transform duration-100"
            style={{ transform: `rotate(${rotation}deg)` }}
          >
            <div
              className="absolute top-1/2 left-1/2 h-[2px] w-1/2 origin-left"
              style={{
                background:
                  "linear-gradient(to right, rgba(255,255,255,0.6), transparent)",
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
                <div className="bg-foreground h-2 w-2 animate-pulse rounded-full" />
                <div className="bg-foreground absolute inset-0 h-2 w-2 animate-ping rounded-full" />
                {point.label && (
                  <div className="bg-background/80 border-foreground/30 absolute top-0 left-3 border px-1 font-mono text-[10px] whitespace-nowrap">
                    {point.label}
                  </div>
                )}
              </div>
            </div>
          )
        })}

        {/* Center dot */}
        <div className="bg-foreground absolute h-1 w-1 rounded-full" />
      </div>
    )
  }
)
HudScanner.displayName = "HudScanner"

export { HudScanner }
