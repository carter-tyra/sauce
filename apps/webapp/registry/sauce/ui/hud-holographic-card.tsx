"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

interface HudHolographicCardProps extends React.HTMLAttributes<HTMLDivElement> {
  layers?: number
  intensity?: number
  children?: React.ReactNode
}

export function HudHolographicCard({
  className,
  layers = 3,
  intensity = 10,
  children,
  ...props
}: HudHolographicCardProps) {
  const [rotation, setRotation] = React.useState({ x: 0, y: 0 })
  const [isHovered, setIsHovered] = React.useState(false)
  const cardRef = React.useRef<HTMLDivElement>(null)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return

    const rect = cardRef.current.getBoundingClientRect()
    const x = (e.clientX - rect.left - rect.width / 2) / rect.width
    const y = (e.clientY - rect.top - rect.height / 2) / rect.height

    setRotation({ x: -y * intensity, y: x * intensity })
  }

  const handleMouseLeave = () => {
    setIsHovered(false)
    setRotation({ x: 0, y: 0 })
  }

  return (
    <div
      ref={cardRef}
      className={cn("relative", className)}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        perspective: "1000px",
      }}
      {...props}
    >
      <div
        className="relative transition-transform duration-200 ease-out"
        style={{
          transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
          transformStyle: "preserve-3d",
        }}
      >
        {/* Main content */}
        <div className="border-foreground/20 bg-background relative z-10 border p-6">
          {children}
        </div>

        {/* Holographic layers */}
        {isHovered &&
          Array.from({ length: layers }).map((_, i) => (
            <div
              key={i}
              className="border-foreground/10 bg-foreground/5 pointer-events-none absolute inset-0 border"
              style={{
                transform: `translateZ(${-10 * (i + 1)}px)`,
                opacity: 1 - (i + 1) / (layers + 1),
              }}
            />
          ))}

        {/* Glitch effect on hover */}
        {isHovered && (
          <>
            <div
              className="pointer-events-none absolute inset-0 border border-red-500/20 bg-red-500/5"
              style={{
                transform: "translateX(-2px) translateZ(-5px)",
              }}
            />
            <div
              className="pointer-events-none absolute inset-0 border border-blue-500/20 bg-blue-500/5"
              style={{
                transform: "translateX(2px) translateZ(-5px)",
              }}
            />
          </>
        )}
      </div>
    </div>
  )
}
