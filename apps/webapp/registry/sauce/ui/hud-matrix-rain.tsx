"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

interface HudMatrixRainProps extends React.HTMLAttributes<HTMLDivElement> {
  density?: number
  speed?: number
  chars?: string
  height?: number
}

export function HudMatrixRain({
  className,
  density = 20,
  speed = 50,
  chars = "01",
  height = 400,
  ...props
}: HudMatrixRainProps) {
  const canvasRef = React.useRef<HTMLCanvasElement>(null)

  React.useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const w = canvas.width
    const h = canvas.height
    const columns = Math.floor(w / density)
    const drops: number[] = Array(columns).fill(1)

    const draw = () => {
      ctx.fillStyle = "rgba(0, 0, 0, 0.05)"
      ctx.fillRect(0, 0, w, h)

      ctx.fillStyle = "currentColor"
      ctx.font = `${density - 2}px monospace`

      for (let i = 0; i < drops.length; i++) {
        const text = chars[Math.floor(Math.random() * chars.length)]
        const x = i * density
        const y = drops[i] * density

        ctx.fillText(text, x, y)

        if (y > h && Math.random() > 0.975) {
          drops[i] = 0
        }

        drops[i]++
      }
    }

    const interval = setInterval(draw, speed)

    return () => clearInterval(interval)
  }, [density, speed, chars, height])

  return (
    <div
      className={cn("relative overflow-hidden", className)}
      style={{ height }}
      {...props}
    >
      <canvas
        ref={canvasRef}
        width={1000}
        height={height}
        className="text-foreground h-full w-full"
      />
    </div>
  )
}
