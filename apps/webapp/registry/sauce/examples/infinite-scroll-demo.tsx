"use client"

import { useState } from "react"

import { HudCard } from "@/registry/sauce/ui/hud-card"
import { HudInfiniteScroll } from "@/registry/sauce/ui/hud-infinite-scroll"

export default function InfiniteScrollDemo() {
  const [items, setItems] = useState(
    Array.from({ length: 10 }, (_, i) => i + 1)
  )
  const [hasMore, setHasMore] = useState(true)

  const loadMore = async () => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1000))

    const newItems = Array.from({ length: 10 }, (_, i) => items.length + i + 1)
    setItems([...items, ...newItems])

    // Stop after 50 items
    if (items.length + newItems.length >= 50) {
      setHasMore(false)
    }
  }

  return (
    <div className="w-full max-w-2xl">
      <HudInfiniteScroll loadMore={loadMore} hasMore={hasMore} threshold={200}>
        <div className="grid gap-4">
          {items.map((item) => (
            <HudCard key={item} className="p-4">
              <h3 className="font-mono text-lg font-bold">Item {item}</h3>
              <p className="text-muted-foreground text-sm">
                This is item number {item} in the infinite scroll list.
              </p>
            </HudCard>
          ))}
        </div>
      </HudInfiniteScroll>
    </div>
  )
}
