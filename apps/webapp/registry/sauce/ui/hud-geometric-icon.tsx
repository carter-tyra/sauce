"use client"

import React from "react"
import { motion } from "motion/react"

import { cn } from "@/lib/utils"

export type IconCategory =
  | "3d"
  | "wireframe"
  | "radial"
  | "sacred"
  | "pattern"
  | "abstract"
  | "gradient"

export type IconVariant =
  // 3D Forms
  | "cube-isometric"
  | "cylinder-3d"
  | "cone-3d"
  | "pyramid-3d"
  | "sphere-gradient"
  | "torus-3d"
  | "ribbon-fold"
  | "stacked-layers"
  | "database-stack"
  // Wireframe
  | "wireframe-cube"
  | "wireframe-hexagon"
  | "wireframe-sphere"
  | "wireframe-pyramid"
  | "wireframe-octagon"
  | "wireframe-diamond"
  | "wireframe-star"
  | "node-network"
  // Radial
  | "concentric-circles"
  | "radial-burst"
  | "spiral-galaxy"
  | "target-rings"
  | "orbital-rings"
  | "compass-rose"
  | "flower-petals"
  | "sun-rays"
  // Sacred Geometry
  | "triangle-nested"
  | "hexagon-nested"
  | "star-of-david"
  | "flower-of-life"
  | "vesica-piscis"
  | "metatron-cube"
  | "pentagon-nested"
  | "sacred-triangle"
  // Patterns
  | "checkered-grid"
  | "checkered-wave"
  | "wave-sine"
  | "grid-mesh"
  | "diagonal-lines"
  | "dots-grid"
  | "chevron-pattern"
  | "zigzag-pattern"
  // Abstract
  | "atomic-structure"
  | "infinity-loop"
  | "venn-circles"
  | "mobius-strip"
  | "knot-celtic"
  | "orbital-electrons"
  | "molecular-bond"
  | "quantum-field"
  // Gradient Forms
  | "gradient-sphere"
  | "gradient-cone"
  | "gradient-cylinder"
  | "gradient-torus"
  | "metallic-sphere"
  | "glass-sphere"

export interface HudGeometricIconProps
  extends React.HTMLAttributes<HTMLDivElement> {
  variant?: IconVariant
  size?: "xs" | "sm" | "md" | "lg" | "xl" | "2xl"
  color?: "white" | "cyan" | "green" | "red" | "yellow" | "purple"
  glow?: "none" | "subtle" | "medium" | "strong"
  animated?: boolean
  animationType?: "rotate" | "pulse" | "float" | "spin" | "breathe"
  showBorder?: boolean
  showCorners?: boolean
  iconId?: string
  interactive?: boolean
  selected?: boolean
}

const sizeClasses = {
  xs: "size-12",
  sm: "size-16",
  md: "size-24",
  lg: "size-32",
  xl: "size-48",
  "2xl": "size-64",
}

const colorClasses = {
  white: "stroke-white fill-white",
  cyan: "stroke-cyan-400 fill-cyan-400",
  green: "stroke-green-400 fill-green-400",
  red: "stroke-red-400 fill-red-400",
  yellow: "stroke-yellow-400 fill-yellow-400",
  purple: "stroke-purple-400 fill-purple-400",
}

const glowClasses = {
  none: "",
  subtle: {
    white: "drop-shadow-[0_0_4px_rgba(255,255,255,0.3)]",
    cyan: "drop-shadow-[0_0_4px_rgba(34,211,238,0.3)]",
    green: "drop-shadow-[0_0_4px_rgba(74,222,128,0.3)]",
    red: "drop-shadow-[0_0_4px_rgba(248,113,113,0.3)]",
    yellow: "drop-shadow-[0_0_4px_rgba(250,204,21,0.3)]",
    purple: "drop-shadow-[0_0_4px_rgba(192,132,252,0.3)]",
  },
  medium: {
    white: "drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]",
    cyan: "drop-shadow-[0_0_8px_rgba(34,211,238,0.5)]",
    green: "drop-shadow-[0_0_8px_rgba(74,222,128,0.5)]",
    red: "drop-shadow-[0_0_8px_rgba(248,113,113,0.5)]",
    yellow: "drop-shadow-[0_0_8px_rgba(250,204,21,0.5)]",
    purple: "drop-shadow-[0_0_8px_rgba(192,132,252,0.5)]",
  },
  strong: {
    white: "drop-shadow-[0_0_12px_rgba(255,255,255,0.8)]",
    cyan: "drop-shadow-[0_0_12px_rgba(34,211,238,0.8)]",
    green: "drop-shadow-[0_0_12px_rgba(74,222,128,0.8)]",
    red: "drop-shadow-[0_0_12px_rgba(248,113,113,0.8)]",
    yellow: "drop-shadow-[0_0_12px_rgba(250,204,21,0.8)]",
    purple: "drop-shadow-[0_0_12px_rgba(192,132,252,0.8)]",
  },
}

const animationVariants = {
  rotate: {
    animate: { rotate: 360 },
    transition: {
      duration: 8,
      repeat: Number.POSITIVE_INFINITY,
      ease: "linear",
    },
  },
  pulse: {
    animate: { scale: [1, 1.05, 1] },
    transition: {
      duration: 2,
      repeat: Number.POSITIVE_INFINITY,
      ease: "easeInOut",
    },
  },
  float: {
    animate: { y: [0, -10, 0] },
    transition: {
      duration: 3,
      repeat: Number.POSITIVE_INFINITY,
      ease: "easeInOut",
    },
  },
  spin: {
    animate: { rotate: [0, 180, 360] },
    transition: {
      duration: 4,
      repeat: Number.POSITIVE_INFINITY,
      ease: "easeInOut",
    },
  },
  breathe: {
    animate: { opacity: [1, 0.5, 1] },
    transition: {
      duration: 2.5,
      repeat: Number.POSITIVE_INFINITY,
      ease: "easeInOut",
    },
  },
}

// SVG Icon Components - 3D Forms
const CubeIsometric = ({ color }: { color: string }) => (
  <svg viewBox="0 0 100 100" className={cn("h-full w-full", color)}>
    <path
      d="M 50 20 L 80 35 L 80 65 L 50 80 L 20 65 L 20 35 Z"
      fill="none"
      strokeWidth="1.5"
    />
    <path d="M 50 20 L 50 50" strokeWidth="1.5" />
    <path d="M 20 35 L 50 50" strokeWidth="1.5" />
    <path d="M 80 35 L 50 50" strokeWidth="1.5" />
    <path d="M 50 50 L 50 80" strokeWidth="1.5" />
  </svg>
)

const Cylinder3D = ({ color }: { color: string }) => (
  <svg viewBox="0 0 100 100" className={cn("h-full w-full", color)}>
    <ellipse cx="50" cy="30" rx="25" ry="8" fill="none" strokeWidth="1.5" />
    <ellipse cx="50" cy="70" rx="25" ry="8" fill="none" strokeWidth="1.5" />
    <line x1="25" y1="30" x2="25" y2="70" strokeWidth="1.5" />
    <line x1="75" y1="30" x2="75" y2="70" strokeWidth="1.5" />
    {[...Array(5)].map((_, i) => (
      <ellipse
        key={i}
        cx="50"
        cy={30 + i * 10}
        rx="25"
        ry="8"
        fill="none"
        strokeWidth="0.5"
        opacity="0.3"
      />
    ))}
  </svg>
)

const Cone3D = ({ color }: { color: string }) => (
  <svg viewBox="0 0 100 100" className={cn("h-full w-full", color)}>
    <ellipse cx="50" cy="75" rx="30" ry="10" fill="none" strokeWidth="1.5" />
    <line x1="20" y1="75" x2="50" y2="20" strokeWidth="1.5" />
    <line x1="80" y1="75" x2="50" y2="20" strokeWidth="1.5" />
    {[...Array(8)].map((_, i) => {
      const angle = (i * 45 * Math.PI) / 180
      const x = 50 + 30 * Math.cos(angle)
      const y = 75 + 10 * Math.sin(angle)
      return (
        <line
          key={i}
          x1="50"
          y1="20"
          x2={x}
          y2={y}
          strokeWidth="0.5"
          opacity="0.3"
        />
      )
    })}
  </svg>
)

const Pyramid3D = ({ color }: { color: string }) => (
  <svg viewBox="0 0 100 100" className={cn("h-full w-full", color)}>
    <path d="M 50 20 L 75 70 L 25 70 Z" fill="none" strokeWidth="1.5" />
    <path d="M 50 20 L 50 70" strokeWidth="1.5" />
    <path d="M 25 70 L 75 70" strokeWidth="1.5" />
    <path d="M 37.5 45 L 62.5 45" strokeWidth="0.5" opacity="0.5" />
  </svg>
)

const SphereGradient = ({ color }: { color: string }) => (
  <svg viewBox="0 0 100 100" className={cn("h-full w-full", color)}>
    <defs>
      <radialGradient id="sphereGrad">
        <stop offset="0%" stopColor="currentColor" stopOpacity="1" />
        <stop offset="100%" stopColor="currentColor" stopOpacity="0.2" />
      </radialGradient>
    </defs>
    <circle
      cx="50"
      cy="50"
      r="35"
      fill="url(#sphereGrad)"
      stroke="currentColor"
      strokeWidth="1"
    />
    <ellipse
      cx="50"
      cy="50"
      rx="35"
      ry="15"
      fill="none"
      strokeWidth="0.5"
      opacity="0.5"
    />
    <ellipse
      cx="50"
      cy="50"
      rx="15"
      ry="35"
      fill="none"
      strokeWidth="0.5"
      opacity="0.5"
    />
  </svg>
)

// Wireframe Forms
const WireframeCube = ({ color }: { color: string }) => (
  <svg viewBox="0 0 100 100" className={cn("h-full w-full", color)}>
    <path d="M 30 35 L 70 35 L 70 75 L 30 75 Z" fill="none" strokeWidth="1.5" />
    <path d="M 40 25 L 80 25 L 80 65 L 70 75" fill="none" strokeWidth="1.5" />
    <path d="M 30 35 L 40 25" strokeWidth="1.5" />
    <path d="M 70 35 L 80 25" strokeWidth="1.5" />
    <path d="M 70 75 L 80 65" strokeWidth="1.5" />
  </svg>
)

const WireframeHexagon = ({ color }: { color: string }) => (
  <svg viewBox="0 0 100 100" className={cn("h-full w-full", color)}>
    {[...Array(3)].map((_, i) => {
      const r = 15 + i * 12
      const points = [...Array(6)]
        .map((_, j) => {
          const angle = (j * 60 - 90) * (Math.PI / 180)
          return `${50 + r * Math.cos(angle)},${50 + r * Math.sin(angle)}`
        })
        .join(" ")
      return (
        <polygon
          key={i}
          points={points}
          fill="none"
          strokeWidth="1.5"
          opacity={1 - i * 0.2}
        />
      )
    })}
    {[...Array(6)].map((_, i) => {
      const angle = (i * 60 - 90) * (Math.PI / 180)
      return (
        <line
          key={i}
          x1="50"
          y1="50"
          x2={50 + 39 * Math.cos(angle)}
          y2={50 + 39 * Math.sin(angle)}
          strokeWidth="0.5"
          opacity="0.5"
        />
      )
    })}
  </svg>
)

const WireframeSphere = ({ color }: { color: string }) => (
  <svg viewBox="0 0 100 100" className={cn("h-full w-full", color)}>
    <circle cx="50" cy="50" r="35" fill="none" strokeWidth="1.5" />
    <ellipse cx="50" cy="50" rx="35" ry="15" fill="none" strokeWidth="1" />
    <ellipse cx="50" cy="50" rx="15" ry="35" fill="none" strokeWidth="1" />
    <ellipse
      cx="50"
      cy="50"
      rx="30"
      ry="10"
      fill="none"
      strokeWidth="0.5"
      opacity="0.5"
    />
    <ellipse
      cx="50"
      cy="50"
      rx="10"
      ry="30"
      fill="none"
      strokeWidth="0.5"
      opacity="0.5"
    />
  </svg>
)

// Radial Patterns
const ConcentricCircles = ({ color }: { color: string }) => (
  <svg viewBox="0 0 100 100" className={cn("h-full w-full", color)}>
    {[...Array(8)].map((_, i) => (
      <circle
        key={i}
        cx="50"
        cy="50"
        r={10 + i * 5}
        fill="none"
        strokeWidth="1"
        opacity={1 - i * 0.1}
      />
    ))}
  </svg>
)

const RadialBurst = ({ color }: { color: string }) => (
  <svg viewBox="0 0 100 100" className={cn("h-full w-full", color)}>
    <circle cx="50" cy="50" r="8" fill="currentColor" />
    {[...Array(24)].map((_, i) => {
      const angle = (i * 15 * Math.PI) / 180
      const length = i % 2 === 0 ? 40 : 35
      return (
        <line
          key={i}
          x1="50"
          y1="50"
          x2={50 + length * Math.cos(angle)}
          y2={50 + length * Math.sin(angle)}
          strokeWidth={i % 2 === 0 ? "1.5" : "1"}
          opacity={i % 2 === 0 ? "1" : "0.6"}
        />
      )
    })}
  </svg>
)

const SpiralGalaxy = ({ color }: { color: string }) => (
  <svg viewBox="0 0 100 100" className={cn("h-full w-full", color)}>
    {[...Array(60)].map((_, i) => {
      const t = i / 60
      const angle = t * Math.PI * 6
      const r = t * 40
      const x = 50 + r * Math.cos(angle)
      const y = 50 + r * Math.sin(angle)
      return (
        <circle
          key={i}
          cx={x}
          cy={y}
          r={0.5 + t * 1.5}
          fill="currentColor"
          opacity={0.3 + t * 0.7}
        />
      )
    })}
  </svg>
)

// Sacred Geometry
const TriangleNested = ({ color }: { color: string }) => (
  <svg viewBox="0 0 100 100" className={cn("h-full w-full", color)}>
    {[...Array(5)].map((_, i) => {
      const size = 40 - i * 8
      const h = (size * Math.sqrt(3)) / 2
      return (
        <path
          key={i}
          d={`M 50 ${50 - h / 2} L ${50 + size / 2} ${50 + h / 2} L ${50 - size / 2} ${50 + h / 2} Z`}
          fill="none"
          strokeWidth="1.5"
          opacity={1 - i * 0.15}
        />
      )
    })}
  </svg>
)

const HexagonNested = ({ color }: { color: string }) => (
  <svg viewBox="0 0 100 100" className={cn("h-full w-full", color)}>
    {[...Array(4)].map((_, i) => {
      const r = 35 - i * 8
      const points = [...Array(6)]
        .map((_, j) => {
          const angle = (j * 60 - 90) * (Math.PI / 180)
          return `${50 + r * Math.cos(angle)},${50 + r * Math.sin(angle)}`
        })
        .join(" ")
      return (
        <polygon
          key={i}
          points={points}
          fill="none"
          strokeWidth="1.5"
          opacity={1 - i * 0.2}
        />
      )
    })}
  </svg>
)

const StarOfDavid = ({ color }: { color: string }) => (
  <svg viewBox="0 0 100 100" className={cn("h-full w-full", color)}>
    <path
      d="M 50 25 L 65 50 L 50 75 L 35 50 Z"
      fill="none"
      strokeWidth="1.5"
      transform="rotate(0 50 50)"
    />
    <path
      d="M 50 25 L 65 50 L 50 75 L 35 50 Z"
      fill="none"
      strokeWidth="1.5"
      transform="rotate(60 50 50)"
    />
    <path
      d="M 50 25 L 65 50 L 50 75 L 35 50 Z"
      fill="none"
      strokeWidth="1.5"
      transform="rotate(120 50 50)"
    />
    <circle
      cx="50"
      cy="50"
      r="30"
      fill="none"
      strokeWidth="0.5"
      opacity="0.3"
    />
  </svg>
)

const FlowerOfLife = ({ color }: { color: string }) => (
  <svg viewBox="0 0 100 100" className={cn("h-full w-full", color)}>
    <circle cx="50" cy="50" r="15" fill="none" strokeWidth="1" />
    {[...Array(6)].map((_, i) => {
      const angle = (i * 60 * Math.PI) / 180
      return (
        <circle
          key={i}
          cx={50 + 15 * Math.cos(angle)}
          cy={50 + 15 * Math.sin(angle)}
          r="15"
          fill="none"
          strokeWidth="1"
        />
      )
    })}
  </svg>
)

// Pattern Fills
const CheckeredGrid = ({ color }: { color: string }) => (
  <svg viewBox="0 0 100 100" className={cn("h-full w-full", color)}>
    {[...Array(8)].map((_, row) =>
      [...Array(8)].map((_, col) => {
        const isChecked = (row + col) % 2 === 0
        return (
          <rect
            key={`${row}-${col}`}
            x={12.5 + col * 9.375}
            y={12.5 + row * 9.375}
            width="9.375"
            height="9.375"
            fill={isChecked ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth="0.5"
          />
        )
      })
    )}
  </svg>
)

const WaveSine = ({ color }: { color: string }) => (
  <svg viewBox="0 0 100 100" className={cn("h-full w-full", color)}>
    {[...Array(8)].map((_, i) => {
      const y = 20 + i * 10
      const points = [...Array(50)]
        .map((_, j) => {
          const x = j * 2
          const wave = Math.sin((j / 50) * Math.PI * 4) * 5
          return `${x},${y + wave}`
        })
        .join(" ")
      return (
        <polyline
          key={i}
          points={points}
          fill="none"
          strokeWidth="1"
          opacity={0.8}
        />
      )
    })}
  </svg>
)

const DiagonalLines = ({ color }: { color: string }) => (
  <svg viewBox="0 0 100 100" className={cn("h-full w-full", color)}>
    {[...Array(20)].map((_, i) => (
      <line
        key={i}
        x1={i * 5}
        y1="0"
        x2={i * 5 + 100}
        y2="100"
        strokeWidth="1"
        opacity="0.6"
      />
    ))}
  </svg>
)

// Abstract Forms
const AtomicStructure = ({ color }: { color: string }) => (
  <svg viewBox="0 0 100 100" className={cn("h-full w-full", color)}>
    <circle cx="50" cy="50" r="5" fill="currentColor" />
    {[...Array(3)].map((_, i) => {
      const angle = (i * 120 * Math.PI) / 180
      return (
        <g key={i}>
          <ellipse
            cx="50"
            cy="50"
            rx="30"
            ry="15"
            fill="none"
            strokeWidth="1"
            transform={`rotate(${i * 60} 50 50)`}
          />
          <circle
            cx={50 + 30 * Math.cos(angle)}
            cy={50 + 30 * Math.sin(angle)}
            r="3"
            fill="currentColor"
            transform={`rotate(${i * 60} 50 50)`}
          />
        </g>
      )
    })}
  </svg>
)

const InfinityLoop = ({ color }: { color: string }) => (
  <svg viewBox="0 0 100 100" className={cn("h-full w-full", color)}>
    <path
      d="M 20 50 Q 35 30, 50 50 Q 65 70, 80 50 Q 65 30, 50 50 Q 35 70, 20 50"
      fill="none"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
)

const VennCircles = ({ color }: { color: string }) => (
  <svg viewBox="0 0 100 100" className={cn("h-full w-full", color)}>
    <circle cx="40" cy="50" r="25" fill="none" strokeWidth="1.5" />
    <circle cx="60" cy="50" r="25" fill="none" strokeWidth="1.5" />
    <path d="M 50 30 L 50 70" strokeWidth="0.5" opacity="0.5" />
  </svg>
)

// Additional patterns
const ChevronPattern = ({ color }: { color: string }) => (
  <svg viewBox="0 0 100 100" className={cn("h-full w-full", color)}>
    {[...Array(6)].map((_, i) => (
      <path
        key={i}
        d={`M ${20 + i * 10} 30 L ${30 + i * 10} 50 L ${20 + i * 10} 70`}
        fill="none"
        strokeWidth="2"
      />
    ))}
  </svg>
)

const CompassRose = ({ color }: { color: string }) => (
  <svg viewBox="0 0 100 100" className={cn("h-full w-full", color)}>
    <circle cx="50" cy="50" r="35" fill="none" strokeWidth="1" />
    {[...Array(8)].map((_, i) => {
      const angle = (i * 45 * Math.PI) / 180
      const isCardinal = i % 2 === 0
      const length = isCardinal ? 35 : 30
      return (
        <line
          key={i}
          x1="50"
          y1="50"
          x2={50 + length * Math.cos(angle - Math.PI / 2)}
          y2={50 + length * Math.sin(angle - Math.PI / 2)}
          strokeWidth={isCardinal ? "2" : "1"}
        />
      )
    })}
    <circle cx="50" cy="50" r="5" fill="currentColor" />
  </svg>
)

const NodeNetwork = ({ color }: { color: string }) => (
  <svg viewBox="0 0 100 100" className={cn("h-full w-full", color)}>
    {[
      [30, 30],
      [70, 30],
      [70, 70],
      [30, 70],
      [50, 50],
    ].map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r="4" fill="currentColor" />
    ))}
    <line x1="30" y1="30" x2="70" y2="30" strokeWidth="1" opacity="0.5" />
    <line x1="70" y1="30" x2="70" y2="70" strokeWidth="1" opacity="0.5" />
    <line x1="70" y1="70" x2="30" y2="70" strokeWidth="1" opacity="0.5" />
    <line x1="30" y1="70" x2="30" y2="30" strokeWidth="1" opacity="0.5" />
    <line x1="30" y1="30" x2="50" y2="50" strokeWidth="1" opacity="0.5" />
    <line x1="70" y1="30" x2="50" y2="50" strokeWidth="1" opacity="0.5" />
    <line x1="70" y1="70" x2="50" y2="50" strokeWidth="1" opacity="0.5" />
    <line x1="30" y1="70" x2="50" y2="50" strokeWidth="1" opacity="0.5" />
  </svg>
)

const StackedLayers = ({ color }: { color: string }) => (
  <svg viewBox="0 0 100 100" className={cn("h-full w-full", color)}>
    {[...Array(5)].map((_, i) => (
      <rect
        key={i}
        x={25 + i * 2}
        y={25 + i * 2}
        width="50"
        height="50"
        fill="none"
        strokeWidth="1.5"
        opacity={1 - i * 0.15}
      />
    ))}
  </svg>
)

const DatabaseStack = ({ color }: { color: string }) => (
  <svg viewBox="0 0 100 100" className={cn("h-full w-full", color)}>
    {[...Array(4)].map((_, i) => (
      <g key={i}>
        <ellipse
          cx="50"
          cy={30 + i * 15}
          rx="25"
          ry="6"
          fill="none"
          strokeWidth="1.5"
        />
        {i < 3 && (
          <>
            <line
              x1="25"
              y1={30 + i * 15}
              x2="25"
              y2={45 + i * 15}
              strokeWidth="1.5"
            />
            <line
              x1="75"
              y1={30 + i * 15}
              x2="75"
              y2={45 + i * 15}
              strokeWidth="1.5"
            />
          </>
        )}
      </g>
    ))}
  </svg>
)

const FlowerPetals = ({ color }: { color: string }) => (
  <svg viewBox="0 0 100 100" className={cn("h-full w-full", color)}>
    {[...Array(8)].map((_, i) => {
      const angle = (i * 45 * Math.PI) / 180
      return (
        <ellipse
          key={i}
          cx={50 + 15 * Math.cos(angle)}
          cy={50 + 15 * Math.sin(angle)}
          rx="8"
          ry="20"
          fill="none"
          strokeWidth="1.5"
          transform={`rotate(${i * 45} ${50 + 15 * Math.cos(angle)} ${50 + 15 * Math.sin(angle)})`}
        />
      )
    })}
    <circle cx="50" cy="50" r="8" fill="currentColor" />
  </svg>
)

const SunRays = ({ color }: { color: string }) => (
  <svg viewBox="0 0 100 100" className={cn("h-full w-full", color)}>
    <circle cx="50" cy="50" r="15" fill="currentColor" />
    {[...Array(12)].map((_, i) => {
      const angle = (i * 30 * Math.PI) / 180
      return (
        <line
          key={i}
          x1={50 + 20 * Math.cos(angle)}
          y1={50 + 20 * Math.sin(angle)}
          x2={50 + 40 * Math.cos(angle)}
          y2={50 + 40 * Math.sin(angle)}
          strokeWidth="2"
          strokeLinecap="round"
        />
      )
    })}
  </svg>
)

const TargetRings = ({ color }: { color: string }) => (
  <svg viewBox="0 0 100 100" className={cn("h-full w-full", color)}>
    {[...Array(5)].map((_, i) => (
      <circle
        key={i}
        cx="50"
        cy="50"
        r={10 + i * 8}
        fill="none"
        strokeWidth="2"
      />
    ))}
    <circle cx="50" cy="50" r="3" fill="currentColor" />
  </svg>
)

const OrbitalRings = ({ color }: { color: string }) => (
  <svg viewBox="0 0 100 100" className={cn("h-full w-full", color)}>
    <circle cx="50" cy="50" r="8" fill="currentColor" />
    <ellipse cx="50" cy="50" rx="35" ry="15" fill="none" strokeWidth="1.5" />
    <ellipse cx="50" cy="50" rx="15" ry="35" fill="none" strokeWidth="1.5" />
    <ellipse
      cx="50"
      cy="50"
      rx="30"
      ry="25"
      fill="none"
      strokeWidth="1.5"
      transform="rotate(45 50 50)"
    />
  </svg>
)

const VesicaPiscis = ({ color }: { color: string }) => (
  <svg viewBox="0 0 100 100" className={cn("h-full w-full", color)}>
    <circle cx="40" cy="50" r="30" fill="none" strokeWidth="1.5" />
    <circle cx="60" cy="50" r="30" fill="none" strokeWidth="1.5" />
    <line x1="50" y1="20" x2="50" y2="80" strokeWidth="0.5" opacity="0.5" />
  </svg>
)

const MetatronCube = ({ color }: { color: string }) => (
  <svg viewBox="0 0 100 100" className={cn("h-full w-full", color)}>
    <circle cx="50" cy="50" r="3" fill="currentColor" />
    {[...Array(6)].map((_, i) => {
      const angle = (i * 60 * Math.PI) / 180
      const x = 50 + 25 * Math.cos(angle)
      const y = 50 + 25 * Math.sin(angle)
      return (
        <g key={i}>
          <circle cx={x} cy={y} r="3" fill="currentColor" />
          <line x1="50" y1="50" x2={x} y2={y} strokeWidth="0.5" />
        </g>
      )
    })}
    {[...Array(6)].map((_, i) => {
      const angle1 = (i * 60 * Math.PI) / 180
      const angle2 = ((i + 1) * 60 * Math.PI) / 180
      const x1 = 50 + 25 * Math.cos(angle1)
      const y1 = 50 + 25 * Math.sin(angle1)
      const x2 = 50 + 25 * Math.cos(angle2)
      const y2 = 50 + 25 * Math.sin(angle2)
      return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth="0.5" />
    })}
  </svg>
)

const GridMesh = ({ color }: { color: string }) => (
  <svg viewBox="0 0 100 100" className={cn("h-full w-full", color)}>
    {[...Array(11)].map((_, i) => (
      <React.Fragment key={i}>
        <line
          x1={i * 10}
          y1="0"
          x2={i * 10}
          y2="100"
          strokeWidth="0.5"
          opacity="0.5"
        />
        <line
          x1="0"
          y1={i * 10}
          x2="100"
          y2={i * 10}
          strokeWidth="0.5"
          opacity="0.5"
        />
      </React.Fragment>
    ))}
  </svg>
)

const DotsGrid = ({ color }: { color: string }) => (
  <svg viewBox="0 0 100 100" className={cn("h-full w-full", color)}>
    {[...Array(10)].map((_, row) =>
      [...Array(10)].map((_, col) => (
        <circle
          key={`${row}-${col}`}
          cx={10 + col * 10}
          cy={10 + row * 10}
          r="1.5"
          fill="currentColor"
        />
      ))
    )}
  </svg>
)

const ZigzagPattern = ({ color }: { color: string }) => (
  <svg viewBox="0 0 100 100" className={cn("h-full w-full", color)}>
    {[...Array(8)].map((_, i) => {
      const y = 15 + i * 10
      const points = [...Array(11)]
        .map((_, j) => {
          const x = j * 10
          const offset = j % 2 === 0 ? 0 : 5
          return `${x},${y + offset}`
        })
        .join(" ")
      return <polyline key={i} points={points} fill="none" strokeWidth="1" />
    })}
  </svg>
)

const MobiusStrip = ({ color }: { color: string }) => (
  <svg viewBox="0 0 100 100" className={cn("h-full w-full", color)}>
    <path
      d="M 30 40 Q 50 30, 70 40 Q 80 50, 70 60 Q 50 70, 30 60 Q 20 50, 30 40"
      fill="none"
      strokeWidth="2"
    />
    <path
      d="M 35 42 Q 50 35, 65 42 Q 73 50, 65 58 Q 50 65, 35 58 Q 27 50, 35 42"
      fill="none"
      strokeWidth="1"
      opacity="0.5"
    />
  </svg>
)

const KnotCeltic = ({ color }: { color: string }) => (
  <svg viewBox="0 0 100 100" className={cn("h-full w-full", color)}>
    <circle cx="50" cy="50" r="30" fill="none" strokeWidth="2" />
    <path d="M 30 30 Q 50 50, 70 30" fill="none" strokeWidth="2" />
    <path d="M 70 30 Q 50 50, 70 70" fill="none" strokeWidth="2" />
    <path d="M 70 70 Q 50 50, 30 70" fill="none" strokeWidth="2" />
    <path d="M 30 70 Q 50 50, 30 30" fill="none" strokeWidth="2" />
  </svg>
)

const OrbitalElectrons = ({ color }: { color: string }) => (
  <svg viewBox="0 0 100 100" className={cn("h-full w-full", color)}>
    <circle cx="50" cy="50" r="6" fill="currentColor" />
    {[...Array(3)].map((_, i) => {
      const angle = (i * 120 * Math.PI) / 180
      return (
        <g key={i}>
          <ellipse
            cx="50"
            cy="50"
            rx="35"
            ry="15"
            fill="none"
            strokeWidth="1"
            transform={`rotate(${i * 60} 50 50)`}
          />
          <circle
            cx={50 + 35 * Math.cos(angle)}
            cy={50 + 15 * Math.sin(angle)}
            r="3"
            fill="currentColor"
            transform={`rotate(${i * 60} 50 50)`}
          />
        </g>
      )
    })}
  </svg>
)

const MolecularBond = ({ color }: { color: string }) => (
  <svg viewBox="0 0 100 100" className={cn("h-full w-full", color)}>
    <circle cx="30" cy="50" r="8" fill="none" strokeWidth="1.5" />
    <circle cx="70" cy="50" r="8" fill="none" strokeWidth="1.5" />
    <line x1="38" y1="50" x2="62" y2="50" strokeWidth="2" />
    <line x1="38" y1="47" x2="62" y2="47" strokeWidth="1" opacity="0.5" />
    <line x1="38" y1="53" x2="62" y2="53" strokeWidth="1" opacity="0.5" />
  </svg>
)

const QuantumField = ({ color }: { color: string }) => (
  <svg viewBox="0 0 100 100" className={cn("h-full w-full", color)}>
    {[...Array(50)].map((_, i) => {
      const x = 10 + (i % 10) * 10
      const y = 10 + Math.floor(i / 10) * 20
      const size = Math.random() * 2 + 0.5
      return (
        <circle
          key={i}
          cx={x}
          cy={y}
          r={size}
          fill="currentColor"
          opacity={Math.random() * 0.5 + 0.3}
        />
      )
    })}
  </svg>
)

const PentagonNested = ({ color }: { color: string }) => (
  <svg viewBox="0 0 100 100" className={cn("h-full w-full", color)}>
    {[...Array(4)].map((_, i) => {
      const r = 35 - i * 8
      const points = [...Array(5)]
        .map((_, j) => {
          const angle = (j * 72 - 90) * (Math.PI / 180)
          return `${50 + r * Math.cos(angle)},${50 + r * Math.sin(angle)}`
        })
        .join(" ")
      return (
        <polygon
          key={i}
          points={points}
          fill="none"
          strokeWidth="1.5"
          opacity={1 - i * 0.2}
        />
      )
    })}
  </svg>
)

const SacredTriangle = ({ color }: { color: string }) => (
  <svg viewBox="0 0 100 100" className={cn("h-full w-full", color)}>
    <path d="M 50 20 L 80 70 L 20 70 Z" fill="none" strokeWidth="1.5" />
    <path d="M 50 20 L 50 70" strokeWidth="0.5" opacity="0.5" />
    <path d="M 50 45 L 35 70" strokeWidth="0.5" opacity="0.5" />
    <path d="M 50 45 L 65 70" strokeWidth="0.5" opacity="0.5" />
    <circle cx="50" cy="45" r="15" fill="none" strokeWidth="1" />
  </svg>
)

const WireframePyramid = ({ color }: { color: string }) => (
  <svg viewBox="0 0 100 100" className={cn("h-full w-full", color)}>
    <path d="M 50 20 L 75 70 L 25 70 Z" fill="none" strokeWidth="1.5" />
    <path d="M 50 20 L 50 70" strokeWidth="1.5" />
    <line x1="25" y1="70" x2="75" y2="70" strokeWidth="1.5" />
    {[...Array(4)].map((_, i) => {
      const t = (i + 1) / 5
      const y = 20 + (70 - 20) * t
      const width = 50 * t
      return (
        <line
          key={i}
          x1={50 - width / 2}
          y1={y}
          x2={50 + width / 2}
          y2={y}
          strokeWidth="0.5"
          opacity="0.5"
        />
      )
    })}
  </svg>
)

const WireframeOctagon = ({ color }: { color: string }) => (
  <svg viewBox="0 0 100 100" className={cn("h-full w-full", color)}>
    {[...Array(3)].map((_, i) => {
      const r = 15 + i * 12
      const points = [...Array(8)]
        .map((_, j) => {
          const angle = (j * 45 - 90) * (Math.PI / 180)
          return `${50 + r * Math.cos(angle)},${50 + r * Math.sin(angle)}`
        })
        .join(" ")
      return (
        <polygon
          key={i}
          points={points}
          fill="none"
          strokeWidth="1.5"
          opacity={1 - i * 0.2}
        />
      )
    })}
  </svg>
)

const WireframeDiamond = ({ color }: { color: string }) => (
  <svg viewBox="0 0 100 100" className={cn("h-full w-full", color)}>
    <path d="M 50 20 L 70 40 L 50 80 L 30 40 Z" fill="none" strokeWidth="1.5" />
    <line x1="30" y1="40" x2="70" y2="40" strokeWidth="1.5" />
    <line x1="50" y1="40" x2="50" y2="80" strokeWidth="1.5" />
    <line x1="30" y1="40" x2="50" y2="80" strokeWidth="0.5" opacity="0.5" />
    <line x1="70" y1="40" x2="50" y2="80" strokeWidth="0.5" opacity="0.5" />
  </svg>
)

const WireframeStar = ({ color }: { color: string }) => (
  <svg viewBox="0 0 100 100" className={cn("h-full w-full", color)}>
    {[...Array(5)].map((_, i) => {
      const angle = (i * 72 - 90) * (Math.PI / 180)
      const x = 50 + 35 * Math.cos(angle)
      const y = 50 + 35 * Math.sin(angle)
      return <line key={i} x1="50" y1="50" x2={x} y2={y} strokeWidth="1.5" />
    })}
    {[...Array(5)].map((_, i) => {
      const angle1 = (i * 72 - 90) * (Math.PI / 180)
      const angle2 = ((i + 2) * 72 - 90) * (Math.PI / 180)
      const x1 = 50 + 35 * Math.cos(angle1)
      const y1 = 50 + 35 * Math.sin(angle1)
      const x2 = 50 + 35 * Math.cos(angle2)
      const y2 = 50 + 35 * Math.sin(angle2)
      return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth="1.5" />
    })}
  </svg>
)

const Torus3D = ({ color }: { color: string }) => (
  <svg viewBox="0 0 100 100" className={cn("h-full w-full", color)}>
    <ellipse cx="50" cy="50" rx="35" ry="35" fill="none" strokeWidth="1.5" />
    <ellipse cx="50" cy="50" rx="20" ry="20" fill="none" strokeWidth="1.5" />
    <path
      d="M 15 50 Q 50 35, 85 50 Q 50 65, 15 50"
      fill="none"
      strokeWidth="1"
    />
    <path
      d="M 50 15 Q 65 50, 50 85 Q 35 50, 50 15"
      fill="none"
      strokeWidth="1"
    />
  </svg>
)

const RibbonFold = ({ color }: { color: string }) => (
  <svg viewBox="0 0 100 100" className={cn("h-full w-full", color)}>
    <path
      d="M 20 40 L 40 30 L 60 40 L 80 30 L 80 70 L 60 60 L 40 70 L 20 60 Z"
      fill="none"
      strokeWidth="1.5"
    />
    <line x1="40" y1="30" x2="40" y2="70" strokeWidth="1" opacity="0.5" />
    <line x1="60" y1="40" x2="60" y2="60" strokeWidth="1" opacity="0.5" />
  </svg>
)

const GradientCone = ({ color }: { color: string }) => (
  <svg viewBox="0 0 100 100" className={cn("h-full w-full", color)}>
    <defs>
      <linearGradient id="coneGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="currentColor" stopOpacity="1" />
        <stop offset="100%" stopColor="currentColor" stopOpacity="0.2" />
      </linearGradient>
    </defs>
    <path
      d="M 50 20 L 75 75 L 25 75 Z"
      fill="url(#coneGrad)"
      stroke="currentColor"
      strokeWidth="1"
    />
    <ellipse
      cx="50"
      cy="75"
      rx="25"
      ry="8"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
    />
  </svg>
)

const GradientCylinder = ({ color }: { color: string }) => (
  <svg viewBox="0 0 100 100" className={cn("h-full w-full", color)}>
    <defs>
      <linearGradient id="cylGrad" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="currentColor" stopOpacity="0.3" />
        <stop offset="50%" stopColor="currentColor" stopOpacity="1" />
        <stop offset="100%" stopColor="currentColor" stopOpacity="0.3" />
      </linearGradient>
    </defs>
    <ellipse
      cx="50"
      cy="30"
      rx="25"
      ry="8"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
    />
    <rect x="25" y="30" width="50" height="40" fill="url(#cylGrad)" />
    <ellipse
      cx="50"
      cy="70"
      rx="25"
      ry="8"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
    />
    <line
      x1="25"
      y1="30"
      x2="25"
      y2="70"
      stroke="currentColor"
      strokeWidth="1"
    />
    <line
      x1="75"
      y1="30"
      x2="75"
      y2="70"
      stroke="currentColor"
      strokeWidth="1"
    />
  </svg>
)

const GradientTorus = ({ color }: { color: string }) => (
  <svg viewBox="0 0 100 100" className={cn("h-full w-full", color)}>
    <defs>
      <radialGradient id="torusGrad">
        <stop offset="30%" stopColor="currentColor" stopOpacity="0.2" />
        <stop offset="70%" stopColor="currentColor" stopOpacity="1" />
        <stop offset="100%" stopColor="currentColor" stopOpacity="0.2" />
      </radialGradient>
    </defs>
    <circle
      cx="50"
      cy="50"
      r="35"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
    />
    <circle
      cx="50"
      cy="50"
      r="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
    />
    <path
      d="M 15 50 Q 50 35, 85 50 Q 50 65, 15 50"
      fill="url(#torusGrad)"
      stroke="currentColor"
      strokeWidth="0.5"
    />
  </svg>
)

const MetallicSphere = ({ color }: { color: string }) => (
  <svg viewBox="0 0 100 100" className={cn("h-full w-full", color)}>
    <defs>
      <radialGradient id="metallicGrad">
        <stop offset="0%" stopColor="currentColor" stopOpacity="1" />
        <stop offset="40%" stopColor="currentColor" stopOpacity="0.6" />
        <stop offset="70%" stopColor="currentColor" stopOpacity="0.3" />
        <stop offset="100%" stopColor="currentColor" stopOpacity="0.1" />
      </radialGradient>
    </defs>
    <circle
      cx="50"
      cy="50"
      r="35"
      fill="url(#metallicGrad)"
      stroke="currentColor"
      strokeWidth="1"
    />
    <circle cx="40" cy="40" r="8" fill="currentColor" opacity="0.8" />
  </svg>
)

const GlassSphere = ({ color }: { color: string }) => (
  <svg viewBox="0 0 100 100" className={cn("h-full w-full", color)}>
    <defs>
      <radialGradient id="glassGrad">
        <stop offset="0%" stopColor="currentColor" stopOpacity="0.1" />
        <stop offset="50%" stopColor="currentColor" stopOpacity="0.3" />
        <stop offset="100%" stopColor="currentColor" stopOpacity="0.8" />
      </radialGradient>
    </defs>
    <circle
      cx="50"
      cy="50"
      r="35"
      fill="url(#glassGrad)"
      stroke="currentColor"
      strokeWidth="1.5"
    />
    <ellipse cx="40" cy="40" rx="12" ry="8" fill="currentColor" opacity="0.4" />
  </svg>
)

const CheckeredWave = ({ color }: { color: string }) => (
  <svg viewBox="0 0 100 100" className={cn("h-full w-full", color)}>
    {[...Array(8)].map((_, row) =>
      [...Array(8)].map((_, col) => {
        const x = 12.5 + col * 10.9375
        const y = 12.5 + row * 10.9375 + Math.sin((col / 8) * Math.PI * 2) * 5
        const isChecked = (row + col) % 2 === 0
        return (
          <rect
            key={`${row}-${col}`}
            x={x}
            y={y}
            width="10.9375"
            height="10.9375"
            fill={isChecked ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth="0.5"
          />
        )
      })
    )}
  </svg>
)

// Icon component mapping
const iconComponents: Record<IconVariant, React.FC<{ color: string }>> = {
  // 3D Forms
  "cube-isometric": CubeIsometric,
  "cylinder-3d": Cylinder3D,
  "cone-3d": Cone3D,
  "pyramid-3d": Pyramid3D,
  "sphere-gradient": SphereGradient,
  "torus-3d": Torus3D,
  "ribbon-fold": RibbonFold,
  "stacked-layers": StackedLayers,
  "database-stack": DatabaseStack,
  // Wireframe
  "wireframe-cube": WireframeCube,
  "wireframe-hexagon": WireframeHexagon,
  "wireframe-sphere": WireframeSphere,
  "wireframe-pyramid": WireframePyramid,
  "wireframe-octagon": WireframeOctagon,
  "wireframe-diamond": WireframeDiamond,
  "wireframe-star": WireframeStar,
  "node-network": NodeNetwork,
  // Radial
  "concentric-circles": ConcentricCircles,
  "radial-burst": RadialBurst,
  "spiral-galaxy": SpiralGalaxy,
  "target-rings": TargetRings,
  "orbital-rings": OrbitalRings,
  "compass-rose": CompassRose,
  "flower-petals": FlowerPetals,
  "sun-rays": SunRays,
  // Sacred Geometry
  "triangle-nested": TriangleNested,
  "hexagon-nested": HexagonNested,
  "star-of-david": StarOfDavid,
  "flower-of-life": FlowerOfLife,
  "vesica-piscis": VesicaPiscis,
  "metatron-cube": MetatronCube,
  "pentagon-nested": PentagonNested,
  "sacred-triangle": SacredTriangle,
  // Patterns
  "checkered-grid": CheckeredGrid,
  "checkered-wave": CheckeredWave,
  "wave-sine": WaveSine,
  "grid-mesh": GridMesh,
  "diagonal-lines": DiagonalLines,
  "dots-grid": DotsGrid,
  "chevron-pattern": ChevronPattern,
  "zigzag-pattern": ZigzagPattern,
  // Abstract
  "atomic-structure": AtomicStructure,
  "infinity-loop": InfinityLoop,
  "venn-circles": VennCircles,
  "mobius-strip": MobiusStrip,
  "knot-celtic": KnotCeltic,
  "orbital-electrons": OrbitalElectrons,
  "molecular-bond": MolecularBond,
  "quantum-field": QuantumField,
  // Gradient Forms
  "gradient-sphere": SphereGradient,
  "gradient-cone": GradientCone,
  "gradient-cylinder": GradientCylinder,
  "gradient-torus": GradientTorus,
  "metallic-sphere": MetallicSphere,
  "glass-sphere": GlassSphere,
}

// Helper to get category from variant
export function getIconCategory(variant: IconVariant): IconCategory {
  if (
    [
      "cube-isometric",
      "cylinder-3d",
      "cone-3d",
      "pyramid-3d",
      "sphere-gradient",
      "torus-3d",
      "ribbon-fold",
      "stacked-layers",
      "database-stack",
    ].includes(variant)
  ) {
    return "3d"
  }
  if (
    [
      "wireframe-cube",
      "wireframe-hexagon",
      "wireframe-sphere",
      "wireframe-pyramid",
      "wireframe-octagon",
      "wireframe-diamond",
      "wireframe-star",
      "node-network",
    ].includes(variant)
  ) {
    return "wireframe"
  }
  if (
    [
      "concentric-circles",
      "radial-burst",
      "spiral-galaxy",
      "target-rings",
      "orbital-rings",
      "compass-rose",
      "flower-petals",
      "sun-rays",
    ].includes(variant)
  ) {
    return "radial"
  }
  if (
    [
      "triangle-nested",
      "hexagon-nested",
      "star-of-david",
      "flower-of-life",
      "vesica-piscis",
      "metatron-cube",
      "pentagon-nested",
      "sacred-triangle",
    ].includes(variant)
  ) {
    return "sacred"
  }
  if (
    [
      "checkered-grid",
      "checkered-wave",
      "wave-sine",
      "grid-mesh",
      "diagonal-lines",
      "dots-grid",
      "chevron-pattern",
      "zigzag-pattern",
    ].includes(variant)
  ) {
    return "pattern"
  }
  if (
    [
      "gradient-sphere",
      "gradient-cone",
      "gradient-cylinder",
      "gradient-torus",
      "metallic-sphere",
      "glass-sphere",
    ].includes(variant)
  ) {
    return "gradient"
  }
  return "abstract"
}

export function HudGeometricIcon({
  variant = "cube-isometric",
  size = "md",
  color = "white",
  glow = "none",
  animated = false,
  animationType = "rotate",
  showBorder = true,
  showCorners = true,
  iconId,
  interactive = true,
  selected = false,
  className,
  ...props
}: HudGeometricIconProps) {
  const IconComponent = iconComponents[variant]
  const glowClass = glow !== "none" ? glowClasses[glow][color] : ""

  const iconContent = (
    <div
      className={cn(
        "relative flex items-center justify-center bg-black",
        sizeClasses[size],
        showBorder && "border border-white/20",
        interactive &&
          "cursor-pointer transition-all duration-300 hover:border-white/40",
        selected && "border-cyan-400 ring-2 ring-cyan-400",
        className
      )}
      {...props}
    >
      {/* Icon */}
      <div className={cn("h-full w-full p-3", glowClass)}>
        <IconComponent color={colorClasses[color]} />
      </div>

      {/* Icon ID */}
      {iconId && (
        <div className="absolute top-1 right-1 font-mono text-[9px] tracking-wider text-white/40 uppercase">
          {iconId}
        </div>
      )}

      {/* Corner brackets */}
      {showCorners && (
        <>
          <div className="absolute top-0 left-0 h-2 w-2 border-t border-l border-white/60" />
          <div className="absolute top-0 right-0 h-2 w-2 border-t border-r border-white/60" />
          <div className="absolute bottom-0 left-0 h-2 w-2 border-b border-l border-white/60" />
          <div className="absolute right-0 bottom-0 h-2 w-2 border-r border-b border-white/60" />
        </>
      )}
    </div>
  )

  if (animated && animationType) {
    const animation = animationVariants[animationType]
    return (
      <motion.div
        animate={animation.animate}
        transition={{
          ...animation.transition,
          ease:
            Array.isArray(animation.transition?.ease) ||
            typeof animation.transition?.ease === "function"
              ? animation.transition?.ease
              : undefined,
        }}
        whileHover={interactive ? { scale: 1.05 } : undefined}
        whileTap={interactive ? { scale: 0.95 } : undefined}
      >
        {iconContent}
      </motion.div>
    )
  }

  if (interactive) {
    return (
      <motion.div
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        transition={{ duration: 0.2 }}
      >
        {iconContent}
      </motion.div>
    )
  }

  return iconContent
}

// Icon Grid Component
export interface HudIconGridProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  icons: Array<{
    variant: IconVariant
    id: string
    color?: HudGeometricIconProps["color"]
  }>
  columns?: 4 | 5 | 6 | 8 | 10
  size?: HudGeometricIconProps["size"]
  color?: HudGeometricIconProps["color"]
  glow?: HudGeometricIconProps["glow"]
  animated?: boolean
  selectable?: boolean
  selectedId?: string
  onSelect?: (id: string, event: React.MouseEvent<HTMLDivElement>) => void
  showLabels?: boolean
}

export function HudIconGrid({
  icons,
  columns = 6,
  size = "md",
  color = "white",
  glow = "none",
  animated = false,
  selectable = false,
  selectedId,
  onSelect,
  showLabels = false,
  className,
  ...props
}: HudIconGridProps) {
  return (
    <div
      className={cn(
        "grid gap-4",
        columns === 4 && "grid-cols-4",
        columns === 5 && "grid-cols-5",
        columns === 6 && "grid-cols-6",
        columns === 8 && "grid-cols-8",
        columns === 10 && "grid-cols-10",
        className
      )}
      {...props}
    >
      {icons.map((icon) => (
        <div key={icon.id} className="flex flex-col items-center gap-2">
          <div
            className={cn(selectable && "cursor-pointer")}
            onClick={(event: React.MouseEvent<HTMLDivElement>) =>
              selectable && onSelect?.(icon.id, event)
            }
          >
            <HudGeometricIcon
              variant={icon.variant}
              size={size}
              color={icon.color || color}
              glow={glow}
              animated={animated}
              iconId={icon.id}
              interactive={selectable}
              selected={selectedId === icon.id}
            />
          </div>
          {showLabels && (
            <span className="text-center font-mono text-xs text-white/60">
              {icon.variant}
            </span>
          )}
        </div>
      ))}
    </div>
  )
}
