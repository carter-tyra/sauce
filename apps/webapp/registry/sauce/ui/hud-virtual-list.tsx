"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

export interface HudVirtualListProps<T> {
  items: T[]
  itemHeight: number
  height: number
  buffer?: number
  renderItem: (item: T, index: number) => React.ReactNode
  className?: string
  emptyState?: React.ReactNode
}

export function HudVirtualList<T>({
  items,
  itemHeight,
  height,
  buffer = 5,
  renderItem,
  className,
  emptyState,
}: HudVirtualListProps<T>) {
  const [scrollTop, setScrollTop] = React.useState(0)
  const containerRef = React.useRef<HTMLDivElement>(null)

  const totalHeight = items.length * itemHeight
  const startIndex = Math.max(0, Math.floor(scrollTop / itemHeight) - buffer)
  const endIndex = Math.min(
    items.length - 1,
    Math.ceil((scrollTop + height) / itemHeight) + buffer
  )

  const visibleItems = React.useMemo(() => {
    const result: Array<{ item: T; index: number }> = []
    for (let i = startIndex; i <= endIndex; i++) {
      result.push({ item: items[i], index: i })
    }
    return result
  }, [items, startIndex, endIndex])

  const handleScroll = React.useCallback((e: React.UIEvent<HTMLDivElement>) => {
    setScrollTop(e.currentTarget.scrollTop)
  }, [])

  if (items.length === 0 && emptyState) {
    return (
      <div
        className={cn("border-foreground/20 bg-background border", className)}
        style={{ height }}
      >
        <div className="flex h-full items-center justify-center">
          {emptyState}
        </div>
      </div>
    )
  }

  return (
    <div
      ref={containerRef}
      onScroll={handleScroll}
      className={cn(
        "border-foreground/20 bg-background overflow-auto border",
        className
      )}
      style={{ height }}
    >
      <div style={{ height: totalHeight, position: "relative" }}>
        {visibleItems.map(({ item, index }) => (
          <div
            key={index}
            style={{
              position: "absolute",
              top: index * itemHeight,
              height: itemHeight,
              left: 0,
              right: 0,
            }}
          >
            {renderItem(item, index)}
          </div>
        ))}
      </div>
    </div>
  )
}
