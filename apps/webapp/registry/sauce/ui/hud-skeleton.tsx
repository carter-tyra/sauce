"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const skeletonVariants = cva("animate-pulse bg-white/10 font-mono", {
  variants: {
    variant: {
      default: "bg-white/10",
      shimmer:
        "bg-gradient-to-r from-white/5 via-white/10 to-white/5 bg-[length:200%_100%] animate-[shimmer_2s_infinite]",
      scanline:
        "bg-white/10 relative overflow-hidden before:absolute before:inset-0 before:bg-gradient-to-b before:from-transparent before:via-white/5 before:to-transparent before:animate-[scan_2s_infinite]",
    },
    corners: {
      none: "",
      all: "hud-corners",
    },
  },
  defaultVariants: {
    variant: "default",
    corners: "none",
  },
})

export interface HudSkeletonProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof skeletonVariants> {
  width?: string | number
  height?: string | number
}

const HudSkeleton = React.forwardRef<HTMLDivElement, HudSkeletonProps>(
  ({ className, variant, corners, width, height, style, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(skeletonVariants({ variant, corners }), className)}
        style={{
          width: typeof width === "number" ? `${width}px` : width,
          height: typeof height === "number" ? `${height}px` : height,
          ...style,
        }}
        {...props}
      />
    )
  }
)
HudSkeleton.displayName = "HudSkeleton"

// Preset skeleton components
const HudSkeletonText = React.forwardRef<HTMLDivElement, HudSkeletonProps>(
  ({ className, ...props }, ref) => {
    return (
      <HudSkeleton
        ref={ref}
        className={cn("h-4 rounded", className)}
        {...props}
      />
    )
  }
)
HudSkeletonText.displayName = "HudSkeletonText"

const HudSkeletonCircle = React.forwardRef<HTMLDivElement, HudSkeletonProps>(
  ({ className, ...props }, ref) => {
    return (
      <HudSkeleton
        ref={ref}
        className={cn("aspect-square rounded-full", className)}
        {...props}
      />
    )
  }
)
HudSkeletonCircle.displayName = "HudSkeletonCircle"

const HudSkeletonCard = React.forwardRef<HTMLDivElement, HudSkeletonProps>(
  ({ className, ...props }, ref) => {
    return (
      <div ref={ref} className={cn("space-y-3", className)} {...props}>
        <HudSkeleton variant="shimmer" corners="all" className="h-48 w-full" />
        <div className="space-y-2">
          <HudSkeletonText variant="shimmer" className="w-3/4" />
          <HudSkeletonText variant="shimmer" className="w-1/2" />
        </div>
      </div>
    )
  }
)
HudSkeletonCard.displayName = "HudSkeletonCard"

export {
  HudSkeleton,
  HudSkeletonText,
  HudSkeletonCircle,
  HudSkeletonCard,
  skeletonVariants,
}
