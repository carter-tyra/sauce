"use client"

import { useEffect, useRef, useState } from "react"

import { cn } from "@/lib/utils"

interface HudCursorProps {
  /**
   * Enable or disable the custom cursor
   */
  enabled?: boolean
  /**
   * Cursor variant
   */
  variant?: "default" | "pointer" | "crosshair" | "target"
  /**
   * Cursor size
   */
  size?: "sm" | "md" | "lg"
  /**
   * Show click animation
   */
  showClickAnimation?: boolean
  /**
   * Cursor color
   */
  color?: string
  /**
   * Enable glow effect
   */
  glow?: boolean
  /**
   * Custom className
   */
  className?: string
}

const sizeMap = {
  sm: 20,
  md: 32,
  lg: 48,
}

export function HudCursor({
  enabled = true,
  variant = "default",
  size = "md",
  showClickAnimation = true,
  color = "#ffffff",
  glow = true,
  className,
}: HudCursorProps) {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [isClicking, setIsClicking] = useState(false)
  const [isPointer, setIsPointer] = useState(false)
  const cursorRef = useRef<HTMLDivElement>(null)
  const rafRef = useRef<number>()

  const cursorSize = sizeMap[size]

  useEffect(() => {
    if (!enabled) return

    const updatePosition = (e: MouseEvent) => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current)
      }

      rafRef.current = requestAnimationFrame(() => {
        setPosition({ x: e.clientX, y: e.clientY })

        // Check if hovering over clickable element
        const target = e.target as HTMLElement
        const isClickable =
          target.tagName === "BUTTON" ||
          target.tagName === "A" ||
          target.onclick !== null ||
          window.getComputedStyle(target).cursor === "pointer"

        setIsPointer(isClickable)
      })
    }

    const handleMouseDown = () => {
      if (showClickAnimation) {
        setIsClicking(true)
      }
    }

    const handleMouseUp = () => {
      if (showClickAnimation) {
        setIsClicking(false)
      }
    }

    document.addEventListener("mousemove", updatePosition)
    document.addEventListener("mousedown", handleMouseDown)
    document.addEventListener("mouseup", handleMouseUp)

    // Hide default cursor
    document.body.style.cursor = "none"
    document.body.style.setProperty("cursor", "none", "important")

    // Apply cursor: none to all elements
    const style = document.createElement("style")
    style.innerHTML = `
      * {
        cursor: none !important;
      }
    `
    document.head.appendChild(style)

    return () => {
      document.removeEventListener("mousemove", updatePosition)
      document.removeEventListener("mousedown", handleMouseDown)
      document.removeEventListener("mouseup", handleMouseUp)
      document.body.style.cursor = ""
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current)
      }
      style.remove()
    }
  }, [enabled, showClickAnimation])

  if (!enabled) return null

  const renderCursor = () => {
    switch (variant) {
      case "crosshair":
        return (
          <svg
            width={cursorSize}
            height={cursorSize}
            viewBox="0 0 2000 2000"
            style={{ width: "100%", height: "100%" }}
          >
            <defs>
              {glow && (
                <filter id="glow">
                  <feGaussianBlur stdDeviation="4" result="coloredBlur" />
                  <feMerge>
                    <feMergeNode in="coloredBlur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              )}
            </defs>
            <g transform="translate(1000, 1000)">
              <path
                fill="none"
                stroke={color}
                strokeWidth="5"
                d="M46.279 24.066v22.213H23.326M-24.066 46.279h-22.213V23.326M-46.279-24.066v-22.213h22.953M24.066-46.279h22.213v22.953"
                transform="scale(5.01)"
                filter={glow ? "url(#glow)" : undefined}
              />
            </g>
          </svg>
        )

      case "target":
        return (
          <svg
            width={cursorSize}
            height={cursorSize}
            viewBox="0 0 100 100"
            style={{ width: "100%", height: "100%" }}
          >
            <defs>
              {glow && (
                <filter id="glow-target">
                  <feGaussianBlur stdDeviation="2" result="coloredBlur" />
                  <feMerge>
                    <feMergeNode in="coloredBlur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              )}
            </defs>
            <circle
              cx="50"
              cy="50"
              r="20"
              fill="none"
              stroke={color}
              strokeWidth="2"
              filter={glow ? "url(#glow-target)" : undefined}
            />
            <circle
              cx="50"
              cy="50"
              r="10"
              fill="none"
              stroke={color}
              strokeWidth="2"
              filter={glow ? "url(#glow-target)" : undefined}
            />
            <line
              x1="50"
              y1="0"
              x2="50"
              y2="30"
              stroke={color}
              strokeWidth="2"
              filter={glow ? "url(#glow-target)" : undefined}
            />
            <line
              x1="50"
              y1="70"
              x2="50"
              y2="100"
              stroke={color}
              strokeWidth="2"
              filter={glow ? "url(#glow-target)" : undefined}
            />
            <line
              x1="0"
              y1="50"
              x2="30"
              y2="50"
              stroke={color}
              strokeWidth="2"
              filter={glow ? "url(#glow-target)" : undefined}
            />
            <line
              x1="70"
              y1="50"
              x2="100"
              y2="50"
              stroke={color}
              strokeWidth="2"
              filter={glow ? "url(#glow-target)" : undefined}
            />
          </svg>
        )

      case "pointer":
        return (
          <svg
            width={cursorSize}
            height={cursorSize}
            viewBox="0 0 24 24"
            style={{ width: "100%", height: "100%" }}
          >
            <defs>
              {glow && (
                <filter id="glow-pointer">
                  <feGaussianBlur stdDeviation="1" result="coloredBlur" />
                  <feMerge>
                    <feMergeNode in="coloredBlur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              )}
            </defs>
            <path
              d="M3 3l7.07 16.97 2.51-7.39 7.39-2.51L3 3z"
              fill={color}
              stroke={color}
              strokeWidth="1"
              filter={glow ? "url(#glow-pointer)" : undefined}
            />
          </svg>
        )

      default:
        return (
          <svg
            width={cursorSize}
            height={cursorSize}
            viewBox="0 0 2000 2000"
            style={{ width: "100%", height: "100%" }}
          >
            <defs>
              {glow && (
                <filter id="glow-default">
                  <feGaussianBlur stdDeviation="4" result="coloredBlur" />
                  <feMerge>
                    <feMergeNode in="coloredBlur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              )}
            </defs>
            <g transform="translate(1000, 1000)">
              <path
                fill="none"
                stroke={color}
                strokeWidth="5"
                d="M46.279 24.066v22.213H23.326M-24.066 46.279h-22.213V23.326M-46.279-24.066v-22.213h22.953M24.066-46.279h22.213v22.953"
                transform="scale(5.01)"
                filter={glow ? "url(#glow-default)" : undefined}
              />
            </g>
          </svg>
        )
    }
  }

  return (
    <div
      ref={cursorRef}
      className={cn(
        "pointer-events-none fixed z-[9999] mix-blend-difference transition-transform",
        isClicking && "scale-75",
        isPointer && "scale-125",
        className
      )}
      style={{
        left: position.x - cursorSize / 2,
        top: position.y - cursorSize / 2,
        width: cursorSize,
        height: cursorSize,
      }}
    >
      {renderCursor()}
    </div>
  )
}

/**
 * Hook to enable/disable custom cursor
 */
export function useHudCursor(enabled = true) {
  useEffect(() => {
    if (enabled) {
      document.body.style.cursor = "none"
    } else {
      document.body.style.cursor = ""
    }

    return () => {
      document.body.style.cursor = ""
    }
  }, [enabled])
}
