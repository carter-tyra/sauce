"use client"

import React from "react"
import { motion } from "motion/react"

import { cn } from "@/lib/utils"

export interface HudPatternProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Pattern variant */
  variant?:
    | "wireframe-sphere"
    | "wireframe-torus"
    | "checkered-wave"
    | "spiral-vortex"
    | "grid-cube"
    | "radial-circles"
    | "perspective-grid"
    | "wave-grid"
    | "checkered-flat"
    | "wireframe-cone"
    | "spiral-tunnel"
    | "grid-pyramid"
  /** Size of the pattern */
  size?: "sm" | "md" | "lg" | "xl"
  /** Color scheme */
  color?: "white" | "cyan" | "green" | "red" | "yellow"
  /** Enable glow effect */
  glow?: boolean
  /** Enable animation */
  animated?: boolean
  /** Pattern number/ID */
  patternId?: string
  /** Show pattern border */
  showBorder?: boolean
  /** Enable hover effect */
  hoverable?: boolean
}

const sizeClasses = {
  sm: "w-24 h-24",
  md: "w-32 h-32",
  lg: "w-48 h-48",
  xl: "w-64 h-64",
}

const colorClasses = {
  white: "stroke-white fill-white",
  cyan: "stroke-cyan-400 fill-cyan-400",
  green: "stroke-green-400 fill-green-400",
  red: "stroke-red-400 fill-red-400",
  yellow: "stroke-yellow-400 fill-yellow-400",
}

const glowClasses = {
  white: "drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]",
  cyan: "drop-shadow-[0_0_8px_rgba(34,211,238,0.5)]",
  green: "drop-shadow-[0_0_8px_rgba(74,222,128,0.5)]",
  red: "drop-shadow-[0_0_8px_rgba(248,113,113,0.5)]",
  yellow: "drop-shadow-[0_0_8px_rgba(250,204,21,0.5)]",
}

// SVG Pattern Components
const WireframeSphere = ({ color }: { color: string }) => (
  <svg viewBox="0 0 200 200" className={cn("h-full w-full", color)}>
    <circle cx="100" cy="100" r="80" fill="none" strokeWidth="1" />
    <ellipse cx="100" cy="100" rx="80" ry="40" fill="none" strokeWidth="1" />
    <ellipse cx="100" cy="100" rx="40" ry="80" fill="none" strokeWidth="1" />
    <ellipse cx="100" cy="100" rx="70" ry="30" fill="none" strokeWidth="0.5" />
    <ellipse cx="100" cy="100" rx="30" ry="70" fill="none" strokeWidth="0.5" />
    {[...Array(12)].map((_, i) => {
      const angle = (i * 30 * Math.PI) / 180
      return (
        <line
          key={i}
          x1="100"
          y1="100"
          x2={100 + 80 * Math.cos(angle)}
          y2={100 + 80 * Math.sin(angle)}
          strokeWidth="0.5"
          opacity="0.3"
        />
      )
    })}
  </svg>
)

const WireframeTorus = ({ color }: { color: string }) => (
  <svg viewBox="0 0 200 200" className={cn("h-full w-full", color)}>
    <ellipse cx="100" cy="100" rx="70" ry="70" fill="none" strokeWidth="1" />
    <ellipse cx="100" cy="100" rx="50" ry="50" fill="none" strokeWidth="1" />
    <path
      d="M 30 100 Q 100 70, 170 100 Q 100 130, 30 100"
      fill="none"
      strokeWidth="1"
    />
    <path
      d="M 100 30 Q 130 100, 100 170 Q 70 100, 100 30"
      fill="none"
      strokeWidth="1"
    />
    {[...Array(16)].map((_, i) => {
      const angle = (i * 22.5 * Math.PI) / 180
      const r1 = 50
      const r2 = 70
      return (
        <line
          key={i}
          x1={100 + r1 * Math.cos(angle)}
          y1={100 + r1 * Math.sin(angle)}
          x2={100 + r2 * Math.cos(angle)}
          y2={100 + r2 * Math.sin(angle)}
          strokeWidth="0.5"
          opacity="0.5"
        />
      )
    })}
  </svg>
)

const CheckeredWave = ({ color }: { color: string }) => (
  <svg viewBox="0 0 200 200" className={cn("h-full w-full", color)}>
    {[...Array(10)].map((_, row) =>
      [...Array(10)].map((_, col) => {
        const x = col * 20
        const y = row * 20 + Math.sin((col / 10) * Math.PI * 2) * 10
        const isChecked = (row + col) % 2 === 0
        return (
          <rect
            key={`${row}-${col}`}
            x={x}
            y={y}
            width="20"
            height="20"
            fill={isChecked ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth="0.5"
          />
        )
      })
    )}
  </svg>
)

const SpiralVortex = ({ color }: { color: string }) => (
  <svg viewBox="0 0 200 200" className={cn("h-full w-full", color)}>
    {[...Array(50)].map((_, i) => {
      const t = i / 50
      const angle = t * Math.PI * 8
      const r = t * 80
      const x = 100 + r * Math.cos(angle)
      const y = 100 + r * Math.sin(angle)
      const nextT = (i + 1) / 50
      const nextAngle = nextT * Math.PI * 8
      const nextR = nextT * 80
      const nextX = 100 + nextR * Math.cos(nextAngle)
      const nextY = 100 + nextR * Math.sin(nextAngle)
      return (
        <line
          key={i}
          x1={x}
          y1={y}
          x2={nextX}
          y2={nextY}
          strokeWidth="1"
          opacity={0.3 + t * 0.7}
        />
      )
    })}
  </svg>
)

const GridCube = ({ color }: { color: string }) => (
  <svg viewBox="0 0 200 200" className={cn("h-full w-full", color)}>
    {/* Front face */}
    <path
      d="M 60 80 L 140 80 L 140 160 L 60 160 Z"
      fill="none"
      strokeWidth="1"
    />
    {/* Top face */}
    <path
      d="M 60 80 L 100 50 L 180 50 L 140 80 Z"
      fill="none"
      strokeWidth="1"
    />
    {/* Right face */}
    <path
      d="M 140 80 L 180 50 L 180 130 L 140 160 Z"
      fill="none"
      strokeWidth="1"
    />
    {/* Grid lines on front face */}
    {[...Array(5)].map((_, i) => (
      <React.Fragment key={i}>
        <line
          x1={60 + i * 20}
          y1="80"
          x2={60 + i * 20}
          y2="160"
          strokeWidth="0.5"
          opacity="0.5"
        />
        <line
          x1="60"
          y1={80 + i * 20}
          x2="140"
          y2={80 + i * 20}
          strokeWidth="0.5"
          opacity="0.5"
        />
      </React.Fragment>
    ))}
  </svg>
)

const RadialCircles = ({ color }: { color: string }) => (
  <svg viewBox="0 0 200 200" className={cn("h-full w-full", color)}>
    {[...Array(8)].map((_, i) => (
      <circle
        key={i}
        cx="100"
        cy="100"
        r={20 + i * 10}
        fill="none"
        strokeWidth="1"
        opacity={1 - i * 0.1}
      />
    ))}
    {[...Array(16)].map((_, i) => {
      const angle = (i * 22.5 * Math.PI) / 180
      return (
        <line
          key={i}
          x1="100"
          y1="100"
          x2={100 + 90 * Math.cos(angle)}
          y2={100 + 90 * Math.sin(angle)}
          strokeWidth="0.5"
          opacity="0.3"
        />
      )
    })}
  </svg>
)

const PerspectiveGrid = ({ color }: { color: string }) => (
  <svg viewBox="0 0 200 200" className={cn("h-full w-full", color)}>
    {/* Vanishing point at center */}
    {[...Array(8)].map((_, i) => {
      const angle = (i * 45 * Math.PI) / 180
      return (
        <line
          key={`radial-${i}`}
          x1="100"
          y1="100"
          x2={100 + 90 * Math.cos(angle)}
          y2={100 + 90 * Math.sin(angle)}
          strokeWidth="1"
        />
      )
    })}
    {/* Concentric squares */}
    {[...Array(5)].map((_, i) => {
      const size = 20 + i * 20
      return (
        <rect
          key={`square-${i}`}
          x={100 - size}
          y={100 - size}
          width={size * 2}
          height={size * 2}
          fill="none"
          strokeWidth="0.5"
          opacity={1 - i * 0.15}
        />
      )
    })}
  </svg>
)

const WaveGrid = ({ color }: { color: string }) => (
  <svg viewBox="0 0 200 200" className={cn("h-full w-full", color)}>
    {[...Array(20)].map((_, i) => {
      const y = i * 10
      const points = [...Array(21)]
        .map((_, j) => {
          const x = j * 10
          const wave = Math.sin((j / 20) * Math.PI * 4 + (i / 20) * Math.PI) * 5
          return `${x},${y + wave}`
        })
        .join(" ")
      return (
        <polyline
          key={i}
          points={points}
          fill="none"
          strokeWidth="0.5"
          opacity={0.5}
        />
      )
    })}
  </svg>
)

const CheckeredFlat = ({ color }: { color: string }) => (
  <svg viewBox="0 0 200 200" className={cn("h-full w-full", color)}>
    {[...Array(10)].map((_, row) =>
      [...Array(10)].map((_, col) => {
        const isChecked = (row + col) % 2 === 0
        return (
          <rect
            key={`${row}-${col}`}
            x={col * 20}
            y={row * 20}
            width="20"
            height="20"
            fill={isChecked ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth="0.5"
          />
        )
      })
    )}
  </svg>
)

const WireframeCone = ({ color }: { color: string }) => (
  <svg viewBox="0 0 200 200" className={cn("h-full w-full", color)}>
    {/* Base circle */}
    <ellipse cx="100" cy="160" rx="60" ry="20" fill="none" strokeWidth="1" />
    {/* Cone lines */}
    {[...Array(16)].map((_, i) => {
      const angle = (i * 22.5 * Math.PI) / 180
      const x = 100 + 60 * Math.cos(angle)
      const y = 160 + 20 * Math.sin(angle)
      return (
        <line
          key={i}
          x1="100"
          y1="40"
          x2={x}
          y2={y}
          strokeWidth="0.5"
          opacity="0.5"
        />
      )
    })}
    {/* Horizontal circles */}
    {[...Array(5)].map((_, i) => {
      const t = i / 5
      const ry = 20 * t
      const rx = 60 * t
      const cy = 40 + (160 - 40) * t
      return (
        <ellipse
          key={i}
          cx="100"
          cy={cy}
          rx={rx}
          ry={ry}
          fill="none"
          strokeWidth="0.5"
          opacity="0.5"
        />
      )
    })}
  </svg>
)

const SpiralTunnel = ({ color }: { color: string }) => (
  <svg viewBox="0 0 200 200" className={cn("h-full w-full", color)}>
    {[...Array(20)].map((_, i) => {
      const t = i / 20
      const r = 10 + t * 80
      const rotation = t * 360
      return (
        <circle
          key={i}
          cx="100"
          cy="100"
          r={r}
          fill="none"
          strokeWidth="1"
          opacity={1 - t * 0.5}
          transform={`rotate(${rotation} 100 100)`}
        />
      )
    })}
  </svg>
)

const GridPyramid = ({ color }: { color: string }) => (
  <svg viewBox="0 0 200 200" className={cn("h-full w-full", color)}>
    {/* Base */}
    <path
      d="M 40 160 L 160 160 L 140 140 L 60 140 Z"
      fill="none"
      strokeWidth="1"
    />
    {/* Sides */}
    <path d="M 40 160 L 100 40 L 160 160" fill="none" strokeWidth="1" />
    <path d="M 60 140 L 100 40" fill="none" strokeWidth="1" />
    <path d="M 140 140 L 100 40" fill="none" strokeWidth="1" />
    {/* Grid on base */}
    {[...Array(5)].map((_, i) => (
      <React.Fragment key={i}>
        <line
          x1={40 + i * 30}
          y1="160"
          x2={60 + i * 20}
          y2="140"
          strokeWidth="0.5"
          opacity="0.5"
        />
        <line
          x1="40"
          y1={160 - i * 5}
          x2="160"
          y2={160 - i * 5}
          strokeWidth="0.5"
          opacity="0.5"
        />
      </React.Fragment>
    ))}
  </svg>
)

const patternComponents = {
  "wireframe-sphere": WireframeSphere,
  "wireframe-torus": WireframeTorus,
  "checkered-wave": CheckeredWave,
  "spiral-vortex": SpiralVortex,
  "grid-cube": GridCube,
  "radial-circles": RadialCircles,
  "perspective-grid": PerspectiveGrid,
  "wave-grid": WaveGrid,
  "checkered-flat": CheckeredFlat,
  "wireframe-cone": WireframeCone,
  "spiral-tunnel": SpiralTunnel,
  "grid-pyramid": GridPyramid,
}

export function HudPattern({
  variant = "wireframe-sphere",
  size = "md",
  color = "white",
  glow = false,
  animated = false,
  patternId,
  showBorder = true,
  hoverable = true,
  className,
  ...props
}: HudPatternProps) {
  const PatternComponent = patternComponents[variant]

  const content = (
    <div
      className={cn(
        "relative flex items-center justify-center",
        sizeClasses[size],
        showBorder && "border border-white/20",
        hoverable && "transition-all duration-300",
        className
      )}
      {...props}
    >
      {/* Pattern */}
      <div
        className={cn(
          "h-full w-full p-4",
          glow && glowClasses[color],
          animated && "animate-pulse"
        )}
      >
        <PatternComponent color={colorClasses[color]} />
      </div>

      {/* Pattern ID */}
      {patternId && (
        <div className="absolute top-1 right-1 font-mono text-[10px] tracking-wider text-white/40">
          {patternId}
        </div>
      )}

      {/* Corner brackets */}
      {showBorder && (
        <>
          <div className="absolute top-0 left-0 h-3 w-3 border-t-2 border-l-2 border-white/60" />
          <div className="absolute top-0 right-0 h-3 w-3 border-t-2 border-r-2 border-white/60" />
          <div className="absolute bottom-0 left-0 h-3 w-3 border-b-2 border-l-2 border-white/60" />
          <div className="absolute right-0 bottom-0 h-3 w-3 border-r-2 border-b-2 border-white/60" />
        </>
      )}
    </div>
  )

  if (animated && hoverable) {
    return (
      <motion.div
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        transition={{ duration: 0.2 }}
      >
        {content}
      </motion.div>
    )
  }

  return content
}

// Pattern Grid Component
export interface HudPatternGridProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  /** Patterns to display */
  patterns: Array<{
    variant: HudPatternProps["variant"]
    id: string
    color?: HudPatternProps["color"]
  }>
  /** Grid columns */
  columns?: 3 | 4 | 5 | 6
  /** Pattern size */
  size?: HudPatternProps["size"]
  /** Enable glow effect */
  glow?: boolean
  /** Enable animations */
  animated?: boolean
  /** Enable selection */
  selectable?: boolean
  /** Selected pattern ID */
  selectedId?: string
  /** On pattern select */
  onSelect?: (id: string) => void
}

export function HudPatternGrid({
  patterns,
  columns = 6,
  size = "md",
  glow = false,
  animated = false,
  selectable = false,
  selectedId,
  onSelect,
  className,
  ...props
}: HudPatternGridProps) {
  return (
    <div
      className={cn(
        "grid gap-4",
        columns === 3 && "grid-cols-3",
        columns === 4 && "grid-cols-4",
        columns === 5 && "grid-cols-5",
        columns === 6 && "grid-cols-6",
        className
      )}
      {...props}
    >
      {patterns.map((pattern) => (
        <div
          key={pattern.id}
          className={cn(
            selectable && "cursor-pointer",
            selectedId === pattern.id && "ring-2 ring-cyan-400"
          )}
          onClick={() => selectable && onSelect?.(pattern.id)}
        >
          <HudPattern
            variant={pattern.variant}
            size={size}
            color={pattern.color}
            glow={glow}
            animated={animated}
            patternId={pattern.id}
            hoverable={selectable}
          />
        </div>
      ))}
    </div>
  )
}
