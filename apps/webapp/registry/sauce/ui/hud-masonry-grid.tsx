"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

export interface HudMasonryGridProps {
  children: React.ReactNode
  columns?: number
  gap?: number
  responsive?: boolean
  className?: string
}

export function HudMasonryGrid({
  children,
  columns = 3,
  gap = 16,
  responsive = true,
  className,
}: HudMasonryGridProps) {
  const [columnHeights, setColumnHeights] = React.useState<number[]>([])
  const containerRef = React.useRef<HTMLDivElement>(null)
  const itemRefs = React.useRef<Map<number, HTMLDivElement>>(new Map())

  const childArray = React.Children.toArray(children)

  const getColumns = () => {
    if (!responsive) return columns

    const width = containerRef.current?.offsetWidth ?? 0
    if (width < 640) return 1
    if (width < 768) return 2
    if (width < 1024) return Math.min(3, columns)
    return columns
  }

  const [currentColumns, setCurrentColumns] = React.useState(columns)

  React.useEffect(() => {
    const handleResize = () => {
      setCurrentColumns(getColumns())
    }

    handleResize()
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [columns, responsive])

  React.useEffect(() => {
    const heights = new Array(currentColumns).fill(0)

    childArray.forEach((_, index) => {
      const element = itemRefs.current.get(index)
      if (element) {
        const shortestColumn = heights.indexOf(Math.min(...heights))
        heights[shortestColumn] += element.offsetHeight + gap
      }
    })

    setColumnHeights(heights)
  }, [childArray, currentColumns, gap])

  const getItemStyle = (index: number): React.CSSProperties => {
    if (columnHeights.length === 0) return {}

    const column = index % currentColumns
    const row = Math.floor(index / currentColumns)

    let top = 0
    for (let i = column; i < index; i += currentColumns) {
      const element = itemRefs.current.get(i)
      if (element) {
        top += element.offsetHeight + gap
      }
    }

    return {
      position: "absolute",
      left: `${(100 / currentColumns) * column}%`,
      top: `${top}px`,
      width: `calc(${100 / currentColumns}% - ${(gap * (currentColumns - 1)) / currentColumns}px)`,
    }
  }

  const containerHeight =
    columnHeights.length > 0 ? Math.max(...columnHeights) : 0

  return (
    <div
      ref={containerRef}
      className={cn("relative w-full", className)}
      style={{ height: containerHeight }}
    >
      {childArray.map((child, index) => (
        <div
          key={index}
          ref={(el) => {
            if (el) itemRefs.current.set(index, el)
            else itemRefs.current.delete(index)
          }}
          style={getItemStyle(index)}
        >
          {child}
        </div>
      ))}
    </div>
  )
}
