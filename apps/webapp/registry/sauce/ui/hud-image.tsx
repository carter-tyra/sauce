"use client"

import React from "react"
import { motion } from "motion/react"

import { cn } from "@/lib/utils"

export interface HudImageProps extends React.HTMLAttributes<HTMLDivElement> {
  src: string
  alt: string
  variant?: "default" | "framed" | "masked" | "scanline" | "glitch"
  mask?: "none" | "circle" | "hexagon" | "octagon" | "rounded"
  size?: "sm" | "md" | "lg" | "xl" | "full"
  glow?: boolean
  scanlines?: boolean
  corners?: boolean
  overlay?: boolean
  tint?: "none" | "red" | "cyan" | "green" | "purple"
  zoom?: boolean
  loading?: boolean
}

const sizeClasses = {
  sm: "w-32 h-32",
  md: "w-48 h-48",
  lg: "w-64 h-64",
  xl: "w-96 h-96",
  full: "w-full h-full",
}

const maskClasses = {
  none: "",
  circle: "rounded-full",
  hexagon: "clip-hexagon",
  octagon: "clip-octagon",
  rounded: "rounded-lg",
}

const tintClasses = {
  none: "",
  red: "hud-tint-red",
  cyan: "hud-tint-cyan",
  green: "hud-tint-green",
  purple: "hud-tint-purple",
}

export function HudImage({
  src,
  alt,
  variant = "default",
  mask = "none",
  size = "md",
  glow = false,
  scanlines = false,
  corners = false,
  overlay = false,
  tint = "none",
  zoom = false,
  loading = false,
  className,
  ...props
}: HudImageProps) {
  const [isZoomed, setIsZoomed] = React.useState(false)

  return (
    <motion.div
      className={cn(
        "relative overflow-hidden bg-black",
        sizeClasses[size],
        maskClasses[mask],
        glow && "shadow-[0_0_20px_rgba(255,255,255,0.3)]",
        zoom && "cursor-zoom-in",
        className
      )}
      onClick={() => zoom && setIsZoomed(!isZoomed)}
      whileHover={zoom ? { scale: 1.05 } : undefined}
      {...props}
    >
      {/* Corner Brackets */}
      {corners && (
        <>
          <div className="absolute top-0 left-0 h-4 w-4 border-t-2 border-l-2 border-white" />
          <div className="absolute top-0 right-0 h-4 w-4 border-t-2 border-r-2 border-white" />
          <div className="absolute bottom-0 left-0 h-4 w-4 border-b-2 border-l-2 border-white" />
          <div className="absolute right-0 bottom-0 h-4 w-4 border-r-2 border-b-2 border-white" />
        </>
      )}

      {/* Image */}
      <motion.img
        src={src}
        alt={alt}
        className={cn(
          "h-full w-full object-cover",
          tintClasses[tint],
          isZoomed && "scale-150"
        )}
        animate={isZoomed ? { scale: 1.5 } : { scale: 1 }}
        transition={{ duration: 0.3 }}
      />

      {/* Scanline Effect */}
      {scanlines && (
        <div className="hud-scanlines pointer-events-none absolute inset-0 opacity-30" />
      )}

      {/* Grid Overlay */}
      {overlay && (
        <div className="pointer-events-none absolute inset-0">
          <div className="grid h-full w-full grid-cols-8 grid-rows-8">
            {Array.from({ length: 64 }).map((_, i) => (
              <div key={i} className="border border-white/10" />
            ))}
          </div>
        </div>
      )}

      {/* Glow Border */}
      {glow && (
        <div className="pointer-events-none absolute inset-0 animate-pulse border-2 border-white/50" />
      )}

      {/* Loading State */}
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/80">
          <div className="h-12 w-12 animate-spin rounded-full border-2 border-white border-t-transparent" />
        </div>
      )}
    </motion.div>
  )
}

// HudImageFrame - Image with decorative HUD frame
export interface HudImageFrameProps extends HudImageProps {
  label?: string
  status?: string
  metadata?: Array<{ label: string; value: string }>
}

export function HudImageFrame({
  label,
  status,
  metadata,
  ...props
}: HudImageFrameProps) {
  return (
    <div className="relative inline-block">
      <HudImage corners {...props} />

      {/* Label */}
      {label && (
        <div className="absolute -top-6 left-0 font-mono text-xs tracking-wider text-white uppercase">
          {label}
        </div>
      )}

      {/* Status Indicator */}
      {status && (
        <div className="absolute top-2 right-2 border border-white/30 bg-black/80 px-2 py-1 font-mono text-xs text-white uppercase">
          {status}
        </div>
      )}

      {/* Metadata */}
      {metadata && metadata.length > 0 && (
        <div className="absolute bottom-2 left-2 space-y-1">
          {metadata.map((item, i) => (
            <div
              key={i}
              className="flex items-center gap-2 border border-white/30 bg-black/80 px-2 py-1 font-mono text-xs text-white"
            >
              <span className="text-white/60">{item.label}:</span>
              <span>{item.value}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

// HudImageComparison - Side-by-side image comparison
export interface HudImageComparisonProps {
  beforeSrc: string
  afterSrc: string
  beforeLabel?: string
  afterLabel?: string
  className?: string
}

export function HudImageComparison({
  beforeSrc,
  afterSrc,
  beforeLabel = "BEFORE",
  afterLabel = "AFTER",
  className,
}: HudImageComparisonProps) {
  const [sliderPosition, setSliderPosition] = React.useState(50)
  const containerRef = React.useRef<HTMLDivElement>(null)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const percentage = (x / rect.width) * 100
    setSliderPosition(Math.max(0, Math.min(100, percentage)))
  }

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative h-96 w-full cursor-ew-resize overflow-hidden",
        className
      )}
      onMouseMove={handleMouseMove}
    >
      {/* Before Image */}
      <div className="absolute inset-0">
        <img
          src={beforeSrc || "/placeholder.svg"}
          alt="Before"
          className="h-full w-full object-cover"
        />
        <div className="absolute top-4 left-4 border border-white/30 bg-black/80 px-3 py-1 font-mono text-sm text-white uppercase">
          {beforeLabel}
        </div>
      </div>

      {/* After Image */}
      <div
        className="absolute inset-0"
        style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
      >
        <img
          src={afterSrc || "/placeholder.svg"}
          alt="After"
          className="h-full w-full object-cover"
        />
        <div className="absolute top-4 right-4 border border-white/30 bg-black/80 px-3 py-1 font-mono text-sm text-white uppercase">
          {afterLabel}
        </div>
      </div>

      {/* Slider */}
      <div
        className="absolute top-0 bottom-0 w-1 bg-white shadow-[0_0_10px_rgba(255,255,255,0.5)]"
        style={{ left: `${sliderPosition}%` }}
      >
        <div className="absolute top-1/2 left-1/2 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-black bg-white">
          <div className="h-4 w-4 border-r-2 border-l-2 border-black" />
        </div>
      </div>

      {/* Scanline Effect */}
      <div className="hud-scanlines pointer-events-none absolute inset-0 opacity-20" />
    </div>
  )
}

// HudImageGrid - Grid layout for multiple images
export interface HudImageGridProps {
  images: Array<{ src: string; alt: string; label?: string }>
  columns?: 2 | 3 | 4
  gap?: "sm" | "md" | "lg"
  className?: string
}

export function HudImageGrid({
  images,
  columns = 3,
  gap = "md",
  className,
}: HudImageGridProps) {
  const gapClasses = {
    sm: "gap-2",
    md: "gap-4",
    lg: "gap-6",
  }

  const columnClasses = {
    2: "grid-cols-2",
    3: "grid-cols-3",
    4: "grid-cols-4",
  }

  return (
    <div
      className={cn("grid", columnClasses[columns], gapClasses[gap], className)}
    >
      {images.map((image, i) => (
        <HudImageFrame
          key={i}
          src={image.src}
          alt={image.alt}
          label={image.label}
          size="full"
          scanlines
          glow
        />
      ))}
    </div>
  )
}
