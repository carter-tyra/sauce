"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

interface HudOscilloscopeProps extends React.HTMLAttributes<HTMLDivElement> {
  channels?: number
  height?: number
  frequency?: number
  amplitude?: number
  waveform?: "sine" | "square" | "sawtooth" | "triangle"
}

export function HudOscilloscope({
  className,
  channels = 1,
  height = 200,
  frequency = 2,
  amplitude = 0.8,
  waveform = "sine",
  ...props
}: HudOscilloscopeProps) {
  const canvasRef = React.useRef<HTMLCanvasElement>(null)
  const animationRef = React.useRef<number>(null)
  const phaseRef = React.useRef(0)

  React.useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const w = canvas.width
    const h = canvas.height

    const getWaveValue = (x: number, channel: number) => {
      const phase = phaseRef.current + (x / w) * Math.PI * 2 * frequency
      const channelOffset = (channel * Math.PI) / channels

      switch (waveform) {
        case "sine":
          return Math.sin(phase + channelOffset) * amplitude
        case "square":
          return Math.sin(phase + channelOffset) > 0 ? amplitude : -amplitude
        case "sawtooth":
          return (
            (((phase + channelOffset) % (Math.PI * 2)) / (Math.PI * 2) - 0.5) *
            2 *
            amplitude
          )
        case "triangle":
          const saw =
            (((phase + channelOffset) % (Math.PI * 2)) / (Math.PI * 2) - 0.5) *
            2
          return (2 * Math.abs(saw) - 1) * amplitude
        default:
          return 0
      }
    }

    const draw = () => {
      // Fade effect
      ctx.fillStyle = "rgba(0, 0, 0, 0.1)"
      ctx.fillRect(0, 0, w, h)

      // Grid
      ctx.strokeStyle = "rgba(255, 255, 255, 0.1)"
      ctx.lineWidth = 1

      // Horizontal lines
      for (let y = 0; y < h; y += h / 8) {
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(w, y)
        ctx.stroke()
      }

      // Vertical lines
      for (let x = 0; x < w; x += w / 10) {
        ctx.beginPath()
        ctx.moveTo(x, 0)
        ctx.lineTo(x, h)
        ctx.stroke()
      }

      // Center line
      ctx.strokeStyle = "rgba(255, 255, 255, 0.2)"
      ctx.beginPath()
      ctx.moveTo(0, h / 2)
      ctx.lineTo(w, h / 2)
      ctx.stroke()

      // Draw waveforms
      for (let channel = 0; channel < channels; channel++) {
        ctx.strokeStyle = `rgba(255, 255, 255, ${1 / channels})`
        ctx.lineWidth = 2
        ctx.beginPath()

        for (let x = 0; x < w; x++) {
          const value = getWaveValue(x, channel)
          const y = h / 2 - (value * h) / 2

          if (x === 0) {
            ctx.moveTo(x, y)
          } else {
            ctx.lineTo(x, y)
          }
        }

        ctx.stroke()
      }

      phaseRef.current += 0.02
      animationRef.current = requestAnimationFrame(draw)
    }

    draw()

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [channels, frequency, amplitude, waveform, height])

  return (
    <div
      className={cn(
        "border-foreground/20 relative overflow-hidden border bg-black",
        className
      )}
      style={{ height }}
      {...props}
    >
      <canvas
        ref={canvasRef}
        width={800}
        height={height}
        className="h-full w-full"
      />

      {/* Controls overlay */}
      <div className="text-foreground/60 pointer-events-none absolute top-2 left-2 font-mono text-[10px] tracking-wider uppercase">
        <div>Frequency: {frequency}Hz</div>
        <div>Amplitude: {Math.round(amplitude * 100)}%</div>
        <div>Channels: {channels}</div>
      </div>
    </div>
  )
}
