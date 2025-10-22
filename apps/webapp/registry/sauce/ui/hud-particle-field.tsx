"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  size: number
}

interface HudParticleFieldProps extends React.HTMLAttributes<HTMLDivElement> {
  particleCount?: number
  connectionDistance?: number
  particleSize?: number
  speed?: number
  interactive?: boolean
  height?: number
}

export function HudParticleField({
  className,
  particleCount = 50,
  connectionDistance = 150,
  particleSize = 2,
  speed = 0.5,
  interactive = true,
  height = 400,
  ...props
}: HudParticleFieldProps) {
  const canvasRef = React.useRef<HTMLCanvasElement>(null)
  const particlesRef = React.useRef<Particle[]>([])
  const mouseRef = React.useRef({ x: 0, y: 0 })
  const animationRef = React.useRef<number>(null)

  React.useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const w = canvas.width
    const h = canvas.height

    // Initialize particles
    particlesRef.current = Array.from({ length: particleCount }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * speed,
      vy: (Math.random() - 0.5) * speed,
      size: particleSize,
    }))

    const draw = () => {
      ctx.fillStyle = "rgba(0, 0, 0, 0.05)"
      ctx.fillRect(0, 0, w, h)

      const particles = particlesRef.current

      // Update and draw particles
      particles.forEach((particle, i) => {
        // Update position
        particle.x += particle.vx
        particle.y += particle.vy

        // Bounce off edges
        if (particle.x < 0 || particle.x > w) particle.vx *= -1
        if (particle.y < 0 || particle.y > h) particle.vy *= -1

        // Mouse interaction
        if (interactive) {
          const dx = mouseRef.current.x - particle.x
          const dy = mouseRef.current.y - particle.y
          const dist = Math.sqrt(dx * dx + dy * dy)

          if (dist < 100) {
            particle.vx -= dx * 0.0001
            particle.vy -= dy * 0.0001
          }
        }

        // Draw particle
        ctx.fillStyle = "currentColor"
        ctx.beginPath()
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2)
        ctx.fill()

        // Draw connections
        particles.slice(i + 1).forEach((otherParticle) => {
          const dx = particle.x - otherParticle.x
          const dy = particle.y - otherParticle.y
          const dist = Math.sqrt(dx * dx + dy * dy)

          if (dist < connectionDistance) {
            ctx.strokeStyle = `rgba(255, 255, 255, ${1 - dist / connectionDistance})`
            ctx.lineWidth = 0.5
            ctx.beginPath()
            ctx.moveTo(particle.x, particle.y)
            ctx.lineTo(otherParticle.x, otherParticle.y)
            ctx.stroke()
          }
        })
      })

      animationRef.current = requestAnimationFrame(draw)
    }

    draw()

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [
    particleCount,
    connectionDistance,
    particleSize,
    speed,
    interactive,
    height,
  ])

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current
    if (!canvas) return

    const rect = canvas.getBoundingClientRect()
    mouseRef.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    }
  }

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
        onMouseMove={handleMouseMove}
      />
    </div>
  )
}
