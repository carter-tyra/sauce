"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

interface HudGeometricMorphProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: number
  shapes?: number
  speed?: number
  complexity?: number
}

export function HudGeometricMorph({
  className,
  size = 200,
  shapes = 6,
  speed = 0.01,
  complexity = 3,
  ...props
}: HudGeometricMorphProps) {
  const canvasRef = React.useRef<HTMLCanvasElement>(null)
  const animationRef = React.useRef<number>(0)
  const timeRef = React.useRef(0)

  React.useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const w = size
    const h = size
    const centerX = w / 2
    const centerY = h / 2

    const draw = () => {
      ctx.clearRect(0, 0, w, h)

      // Draw multiple morphing shapes
      for (let layer = 0; layer < complexity; layer++) {
        ctx.strokeStyle = `rgba(255, 255, 255, ${0.8 - layer * 0.2})`
        ctx.lineWidth = 2 - layer * 0.5
        ctx.beginPath()

        const radius = (size / 3) * (1 + layer * 0.3)
        const angleStep = (Math.PI * 2) / shapes

        for (let i = 0; i <= shapes; i++) {
          const angle = angleStep * i + timeRef.current * (layer + 1)
          const morph =
            Math.sin(timeRef.current * 2 + i + layer) * 10 +
            Math.cos(timeRef.current * 3 + i - layer) * 5

          const x = centerX + Math.cos(angle) * (radius + morph)
          const y = centerY + Math.sin(angle) * (radius + morph)

          if (i === 0) {
            ctx.moveTo(x, y)
          } else {
            ctx.lineTo(x, y)
          }
        }

        ctx.closePath()
        ctx.stroke()
      }

      timeRef.current += speed
      animationRef.current = requestAnimationFrame(draw)
    }

    draw()

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [size, shapes, speed, complexity])

  return (
    <div
      className={cn(
        "relative inline-flex items-center justify-center",
        className
      )}
      style={{ width: size, height: size }}
      {...props}
    >
      <canvas
        ref={canvasRef}
        width={size}
        height={size}
        className="text-foreground"
      />
    </div>
  )
}
