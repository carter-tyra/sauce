"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

import { HudSpinner } from "./hud-spinner"

export interface HudInfiniteScrollProps {
  children: React.ReactNode
  loadMore: () => Promise<void>
  hasMore: boolean
  loader?: React.ReactNode
  threshold?: number
  className?: string
}

export function HudInfiniteScroll({
  children,
  loadMore,
  hasMore,
  loader,
  threshold = 200,
  className,
}: HudInfiniteScrollProps) {
  const [isLoading, setIsLoading] = React.useState(false)
  const observerTarget = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      async (entries) => {
        const [entry] = entries
        if (entry.isIntersecting && hasMore && !isLoading) {
          setIsLoading(true)
          try {
            await loadMore()
          } finally {
            setIsLoading(false)
          }
        }
      },
      {
        rootMargin: `${threshold}px`,
      }
    )

    const currentTarget = observerTarget.current
    if (currentTarget) {
      observer.observe(currentTarget)
    }

    return () => {
      if (currentTarget) {
        observer.unobserve(currentTarget)
      }
    }
  }, [hasMore, isLoading, loadMore, threshold])

  return (
    <div className={cn("w-full", className)}>
      {children}

      {hasMore && (
        <div ref={observerTarget} className="flex justify-center py-8">
          {isLoading &&
            (loader || (
              <div className="flex items-center gap-2">
                <HudSpinner className="text-foreground/60 h-4 w-4" />
                <span className="text-foreground/60 font-mono text-xs">
                  Loading...
                </span>
              </div>
            ))}
        </div>
      )}
    </div>
  )
}
