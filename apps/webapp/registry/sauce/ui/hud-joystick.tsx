"use client"

import * as React from "react"
import { ChevronDown, ChevronLeft, ChevronRight, ChevronUp } from "lucide-react"

import { cn } from "@/lib/utils"

export interface HudJoystickProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: number
  onDirectionChange?: (x: number, y: number) => void
  label?: string
}

export function HudJoystick({
  className,
  size = 180,
  onDirectionChange,
  label,
  ...props
}: HudJoystickProps) {
  const [position, setPosition] = React.useState({ x: 0, y: 0 })
  const [isDragging, setIsDragging] = React.useState(false)
  const containerRef = React.useRef<HTMLDivElement>(null)

  const handleInteraction = React.useCallback(
    (clientX: number, clientY: number) => {
      if (!containerRef.current) return

      const rect = containerRef.current.getBoundingClientRect()
      const centerX = rect.left + rect.width / 2
      const centerY = rect.top + rect.height / 2

      const deltaX = clientX - centerX
      const deltaY = clientY - centerY

      const maxDistance = (size - 80) / 2
      const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY)

      let x = deltaX
      let y = deltaY

      if (distance > maxDistance) {
        const angle = Math.atan2(deltaY, deltaX)
        x = Math.cos(angle) * maxDistance
        y = Math.sin(angle) * maxDistance
      }

      setPosition({ x, y })
      onDirectionChange?.(x / maxDistance, y / maxDistance)
    },
    [size, onDirectionChange]
  )

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true)
    handleInteraction(e.clientX, e.clientY)
  }

  const handleMouseMove = React.useCallback(
    (e: MouseEvent) => {
      if (!isDragging) return
      handleInteraction(e.clientX, e.clientY)
    },
    [isDragging, handleInteraction]
  )

  const handleMouseUp = React.useCallback(() => {
    setIsDragging(false)
    setPosition({ x: 0, y: 0 })
    onDirectionChange?.(0, 0)
  }, [onDirectionChange])

  React.useEffect(() => {
    if (isDragging) {
      window.addEventListener("mousemove", handleMouseMove)
      window.addEventListener("mouseup", handleMouseUp)
      return () => {
        window.removeEventListener("mousemove", handleMouseMove)
        window.removeEventListener("mouseup", handleMouseUp)
      }
    }
  }, [isDragging, handleMouseMove, handleMouseUp])

  return (
    <div className={cn("relative select-none", className)} {...props}>
      <div
        ref={containerRef}
        className="border-foreground/20 bg-foreground/5 relative rounded-full border-2"
        style={{ width: size, height: size }}
        onMouseDown={handleMouseDown}
      >
        {/* Concentric circles */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div
            className="border-foreground/10 rounded-full border"
            style={{ width: size * 0.7, height: size * 0.7 }}
          />
        </div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div
            className="border-foreground/10 rounded-full border"
            style={{ width: size * 0.4, height: size * 0.4 }}
          />
        </div>

        {/* Crosshair */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="bg-foreground/20 h-px w-1/3" />
        </div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="bg-foreground/20 h-1/3 w-px" />
        </div>

        {/* Direction indicators */}
        <div className="absolute top-2 left-1/2 -translate-x-1/2">
          <ChevronUp className="text-foreground/40 h-4 w-4" />
        </div>
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2">
          <ChevronDown className="text-foreground/40 h-4 w-4" />
        </div>
        <div className="absolute top-1/2 left-2 -translate-y-1/2">
          <ChevronLeft className="text-foreground/40 h-4 w-4" />
        </div>
        <div className="absolute top-1/2 right-2 -translate-y-1/2">
          <ChevronRight className="text-foreground/40 h-4 w-4" />
        </div>

        {/* Joystick knob */}
        <div
          className="absolute top-1/2 left-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center transition-transform"
          style={{
            transform: `translate(calc(-50% + ${position.x}px), calc(-50% + ${position.y}px))`,
          }}
        >
          <div className="border-foreground/40 bg-foreground/10 hover:border-foreground/60 h-16 w-16 rounded-full border-2 shadow-lg transition-colors" />
          <div className="bg-foreground/80 absolute h-8 w-8 rounded-full" />
        </div>
      </div>

      {label && (
        <div className="text-foreground/60 mt-2 text-center text-xs">
          {label}
        </div>
      )}
    </div>
  )
}
