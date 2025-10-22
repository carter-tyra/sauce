"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

interface HudScanLineOverlayProps extends React.HTMLAttributes<HTMLDivElement> {
  speed?: number
  intensity?: "low" | "medium" | "high"
  showVignette?: boolean
  showNoise?: boolean
}

export function HudScanLineOverlay({
  className,
  speed = 5,
  intensity = "medium",
  showVignette = true,
  showNoise = false,
  children,
  ...props
}: HudScanLineOverlayProps) {
  const lineOpacity =
    intensity === "low" ? 0.02 : intensity === "medium" ? 0.05 : 0.1
  const distortion = intensity === "low" ? 0.5 : intensity === "medium" ? 1 : 2

  return (
    <div className={cn("relative overflow-hidden", className)} {...props}>
      {children}

      {/* Scan lines */}
      <div
        className="pointer-events-none absolute inset-0 bg-repeat"
        style={{
          backgroundImage: `linear-gradient(rgba(255, 255, 255, ${lineOpacity}) 1px, transparent 1px)`,
          backgroundSize: "100% 4px",
          animation: `scanline ${speed}s linear infinite`,
        }}
      />

      {/* Vignette */}
      {showVignette && (
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at center, transparent 0%, rgba(0, 0, 0, 0.3) 100%)",
          }}
        />
      )}

      {/* Noise texture */}
      {showNoise && (
        <div
          className="pointer-events-none absolute inset-0 opacity-5"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          }}
        />
      )}

      <style jsx>{`
        @keyframes scanline {
          0% {
            transform: translateY(0);
          }
          100% {
            transform: translateY(4px);
          }
        }
      `}</style>
    </div>
  )
}
