"use client"

import * as React from "react"
import { GripHorizontal, GripVertical } from "lucide-react"

import { cn } from "@/lib/utils"

export interface HudSplitPaneProps {
  direction?: "horizontal" | "vertical"
  defaultSize?: number
  minSize?: number
  maxSize?: number
  children: [React.ReactNode, React.ReactNode]
  className?: string
  onResize?: (size: number) => void
}

export function HudSplitPane({
  direction = "horizontal",
  defaultSize = 50,
  minSize = 10,
  maxSize = 90,
  children,
  className,
  onResize,
}: HudSplitPaneProps) {
  const [size, setSize] = React.useState(defaultSize)
  const [isDragging, setIsDragging] = React.useState(false)
  const containerRef = React.useRef<HTMLDivElement>(null)

  const handleMouseDown = () => {
    setIsDragging(true)
  }

  React.useEffect(() => {
    if (!isDragging) return

    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return

      const rect = containerRef.current.getBoundingClientRect()
      let newSize: number

      if (direction === "horizontal") {
        const x = e.clientX - rect.left
        newSize = (x / rect.width) * 100
      } else {
        const y = e.clientY - rect.top
        newSize = (y / rect.height) * 100
      }

      newSize = Math.max(minSize, Math.min(maxSize, newSize))
      setSize(newSize)
      onResize?.(newSize)
    }

    const handleMouseUp = () => {
      setIsDragging(false)
    }

    document.addEventListener("mousemove", handleMouseMove)
    document.addEventListener("mouseup", handleMouseUp)

    return () => {
      document.removeEventListener("mousemove", handleMouseMove)
      document.removeEventListener("mouseup", handleMouseUp)
    }
  }, [isDragging, direction, minSize, maxSize, onResize])

  const isHorizontal = direction === "horizontal"

  return (
    <div
      ref={containerRef}
      className={cn(
        "flex h-full w-full",
        isHorizontal ? "flex-row" : "flex-col",
        className
      )}
    >
      {/* First Pane */}
      <div
        className="overflow-auto"
        style={{
          [isHorizontal ? "width" : "height"]: `${size}%`,
        }}
      >
        {children[0]}
      </div>

      {/* Divider */}
      <div
        className={cn(
          "group bg-foreground/10 hover:bg-foreground/20 relative flex items-center justify-center transition-colors",
          isHorizontal ? "w-1 cursor-col-resize" : "h-1 cursor-row-resize",
          isDragging && "bg-foreground/30"
        )}
        onMouseDown={handleMouseDown}
      >
        <div
          className={cn(
            "bg-background border-foreground/20 absolute flex items-center justify-center rounded border opacity-0 transition-opacity group-hover:opacity-100",
            isHorizontal
              ? "h-12 w-4 -translate-x-1/2"
              : "h-4 w-12 -translate-y-1/2",
            isDragging && "opacity-100"
          )}
        >
          {isHorizontal ? (
            <GripVertical className="text-foreground/40 h-3 w-3" />
          ) : (
            <GripHorizontal className="text-foreground/40 h-3 w-3" />
          )}
        </div>
      </div>

      {/* Second Pane */}
      <div
        className="flex-1 overflow-auto"
        style={{
          [isHorizontal ? "width" : "height"]: `${100 - size}%`,
        }}
      >
        {children[1]}
      </div>
    </div>
  )
}
