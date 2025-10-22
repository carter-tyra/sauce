"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

interface HudWireframeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?:
    | "cube"
    | "sphere"
    | "pyramid"
    | "terrain"
    | "torus"
    | "cylinder"
    | "cone"
    | "octahedron"
    | "icosahedron"
    | "dodecahedron"
    | "helix"
    | "diamond"
    | "ring"
    | "tube"
    | "knot"
    | "grid"
    | "prism"
    | "star"
    | "capsule"
  size?: number
  animated?: boolean
}

const HudWireframe = React.forwardRef<HTMLDivElement, HudWireframeProps>(
  (
    { className, variant = "cube", size = 200, animated = true, ...props },
    ref
  ) => {
    const [rotation, setRotation] = React.useState(0)
    const [mounted, setMounted] = React.useState(false)

    React.useEffect(() => {
      setMounted(true)
    }, [])

    React.useEffect(() => {
      if (!animated) return

      const interval = setInterval(() => {
        setRotation((prev) => prev + 1)
      }, 50)

      return () => clearInterval(interval)
    }, [animated])

    return (
      <div
        ref={ref}
        className={cn("relative flex items-center justify-center", className)}
        style={{ width: size, height: size }}
        {...props}
      >
        {!mounted ? (
          <div className="h-full w-full border border-white/10 bg-black/40" />
        ) : (
          <svg
            width={size}
            height={size}
            viewBox="0 0 200 200"
            className="text-foreground"
          >
            {variant === "cube" && (
              <g transform={`rotate(${rotation} 100 100)`}>
                {/* Front face */}
                <path
                  d="M 60 60 L 140 60 L 140 140 L 60 140 Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                />
                {/* Back face */}
                <path
                  d="M 80 40 L 160 40 L 160 120 L 80 120 Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                />
                {/* Connecting lines */}
                <line
                  x1="60"
                  y1="60"
                  x2="80"
                  y2="40"
                  stroke="currentColor"
                  strokeWidth="1"
                />
                <line
                  x1="140"
                  y1="60"
                  x2="160"
                  y2="40"
                  stroke="currentColor"
                  strokeWidth="1"
                />
                <line
                  x1="140"
                  y1="140"
                  x2="160"
                  y2="120"
                  stroke="currentColor"
                  strokeWidth="1"
                />
                <line
                  x1="60"
                  y1="140"
                  x2="80"
                  y2="120"
                  stroke="currentColor"
                  strokeWidth="1"
                />
              </g>
            )}

            {variant === "sphere" && (
              <g transform={`rotate(${rotation} 100 100)`}>
                <circle
                  cx="100"
                  cy="100"
                  r="60"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                />
                <ellipse
                  cx="100"
                  cy="100"
                  rx="60"
                  ry="20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                />
                <ellipse
                  cx="100"
                  cy="100"
                  rx="20"
                  ry="60"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                />
                <path
                  d="M 40 100 Q 100 80 160 100"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                />
                <path
                  d="M 40 100 Q 100 120 160 100"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                />
              </g>
            )}

            {variant === "pyramid" && (
              <g transform={`rotate(${rotation} 100 100)`}>
                <path
                  d="M 100 40 L 160 140 L 40 140 Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                />
                <line
                  x1="100"
                  y1="40"
                  x2="100"
                  y2="140"
                  stroke="currentColor"
                  strokeWidth="1"
                />
                <line
                  x1="40"
                  y1="140"
                  x2="160"
                  y2="140"
                  stroke="currentColor"
                  strokeWidth="1"
                />
              </g>
            )}

            {variant === "terrain" && (
              <g>
                {Array.from({ length: 20 }).map((_, i) =>
                  Array.from({ length: 20 }).map((_, j) => {
                    const x = 10 + i * 9
                    const y = 10 + j * 9
                    const offset = Math.sin((i + j + rotation / 10) * 0.5) * 3
                    return (
                      <circle
                        key={`${i}-${j}`}
                        cx={x}
                        cy={y + offset}
                        r="0.5"
                        fill="currentColor"
                        opacity={0.3 + Math.abs(offset) / 10}
                      />
                    )
                  })
                )}
              </g>
            )}

            {variant === "torus" && (
              <g transform={`rotate(${rotation} 100 100)`}>
                <ellipse
                  cx="100"
                  cy="100"
                  rx="60"
                  ry="30"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                />
                <ellipse
                  cx="100"
                  cy="100"
                  rx="40"
                  ry="20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                />
                <path
                  d="M 40 100 Q 100 70 160 100"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                />
                <path
                  d="M 40 100 Q 100 130 160 100"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                />
                <ellipse
                  cx="100"
                  cy="100"
                  rx="60"
                  ry="15"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                  opacity="0.5"
                />
                <ellipse
                  cx="100"
                  cy="100"
                  rx="40"
                  ry="10"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                  opacity="0.5"
                />
              </g>
            )}

            {variant === "cylinder" && (
              <g transform={`rotate(${rotation} 100 100)`}>
                <ellipse
                  cx="100"
                  cy="60"
                  rx="40"
                  ry="15"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                />
                <ellipse
                  cx="100"
                  cy="140"
                  rx="40"
                  ry="15"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                />
                <line
                  x1="60"
                  y1="60"
                  x2="60"
                  y2="140"
                  stroke="currentColor"
                  strokeWidth="1"
                />
                <line
                  x1="140"
                  y1="60"
                  x2="140"
                  y2="140"
                  stroke="currentColor"
                  strokeWidth="1"
                />
                <line
                  x1="100"
                  y1="45"
                  x2="100"
                  y2="155"
                  stroke="currentColor"
                  strokeWidth="1"
                  opacity="0.3"
                />
              </g>
            )}

            {variant === "cone" && (
              <g transform={`rotate(${rotation} 100 100)`}>
                <ellipse
                  cx="100"
                  cy="140"
                  rx="50"
                  ry="20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                />
                <line
                  x1="100"
                  y1="40"
                  x2="50"
                  y2="140"
                  stroke="currentColor"
                  strokeWidth="1"
                />
                <line
                  x1="100"
                  y1="40"
                  x2="150"
                  y2="140"
                  stroke="currentColor"
                  strokeWidth="1"
                />
                <line
                  x1="100"
                  y1="40"
                  x2="100"
                  y2="160"
                  stroke="currentColor"
                  strokeWidth="1"
                  opacity="0.3"
                />
                <path
                  d="M 50 140 Q 100 130 150 140"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                  opacity="0.5"
                />
              </g>
            )}

            {variant === "octahedron" && (
              <g transform={`rotate(${rotation} 100 100)`}>
                <path
                  d="M 100 40 L 140 100 L 100 160 L 60 100 Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                />
                <line
                  x1="100"
                  y1="40"
                  x2="100"
                  y2="160"
                  stroke="currentColor"
                  strokeWidth="1"
                />
                <line
                  x1="60"
                  y1="100"
                  x2="140"
                  y2="100"
                  stroke="currentColor"
                  strokeWidth="1"
                />
                <path
                  d="M 100 40 L 120 100 L 100 160 L 80 100 Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                  opacity="0.5"
                />
              </g>
            )}

            {variant === "icosahedron" && (
              <g transform={`rotate(${rotation} 100 100)`}>
                <path
                  d="M 100 40 L 130 70 L 120 110 L 80 110 L 70 70 Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                />
                <path
                  d="M 100 160 L 130 130 L 120 90 L 80 90 L 70 130 Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                />
                <line
                  x1="130"
                  y1="70"
                  x2="130"
                  y2="130"
                  stroke="currentColor"
                  strokeWidth="1"
                />
                <line
                  x1="70"
                  y1="70"
                  x2="70"
                  y2="130"
                  stroke="currentColor"
                  strokeWidth="1"
                />
                <line
                  x1="120"
                  y1="110"
                  x2="120"
                  y2="90"
                  stroke="currentColor"
                  strokeWidth="1"
                />
                <line
                  x1="80"
                  y1="110"
                  x2="80"
                  y2="90"
                  stroke="currentColor"
                  strokeWidth="1"
                />
              </g>
            )}

            {variant === "dodecahedron" && (
              <g transform={`rotate(${rotation} 100 100)`}>
                <path
                  d="M 100 40 L 130 55 L 140 85 L 120 110 L 80 110 L 60 85 L 70 55 Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                />
                <path
                  d="M 100 160 L 130 145 L 140 115 L 120 90 L 80 90 L 60 115 L 70 145 Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                />
                <line
                  x1="130"
                  y1="55"
                  x2="130"
                  y2="145"
                  stroke="currentColor"
                  strokeWidth="1"
                />
                <line
                  x1="70"
                  y1="55"
                  x2="70"
                  y2="145"
                  stroke="currentColor"
                  strokeWidth="1"
                />
              </g>
            )}

            {variant === "helix" && (
              <g>
                {Array.from({ length: 50 }).map((_, i) => {
                  const angle = (i / 50) * Math.PI * 4 + rotation / 20
                  const x = 100 + Math.cos(angle) * 40
                  const y = 40 + (i / 50) * 120
                  const nextAngle = ((i + 1) / 50) * Math.PI * 4 + rotation / 20
                  const nextX = 100 + Math.cos(nextAngle) * 40
                  const nextY = 40 + ((i + 1) / 50) * 120
                  return (
                    <line
                      key={i}
                      x1={x}
                      y1={y}
                      x2={nextX}
                      y2={nextY}
                      stroke="currentColor"
                      strokeWidth="1"
                      opacity={0.7}
                    />
                  )
                })}
              </g>
            )}

            {variant === "diamond" && (
              <g transform={`rotate(${rotation} 100 100)`}>
                <path
                  d="M 100 40 L 140 80 L 100 160 L 60 80 Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                />
                <path
                  d="M 60 80 L 140 80"
                  stroke="currentColor"
                  strokeWidth="1"
                />
                <line
                  x1="100"
                  y1="40"
                  x2="100"
                  y2="160"
                  stroke="currentColor"
                  strokeWidth="1"
                />
                <line
                  x1="60"
                  y1="80"
                  x2="100"
                  y2="160"
                  stroke="currentColor"
                  strokeWidth="1"
                />
                <line
                  x1="140"
                  y1="80"
                  x2="100"
                  y2="160"
                  stroke="currentColor"
                  strokeWidth="1"
                />
                <line
                  x1="80"
                  y1="60"
                  x2="80"
                  y2="80"
                  stroke="currentColor"
                  strokeWidth="1"
                  opacity="0.5"
                />
                <line
                  x1="120"
                  y1="60"
                  x2="120"
                  y2="80"
                  stroke="currentColor"
                  strokeWidth="1"
                  opacity="0.5"
                />
              </g>
            )}

            {variant === "ring" && (
              <g transform={`rotate(${rotation} 100 100)`}>
                <circle
                  cx="100"
                  cy="100"
                  r="60"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                />
                <circle
                  cx="100"
                  cy="100"
                  r="50"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                />
                <circle
                  cx="100"
                  cy="100"
                  r="40"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                />
                {Array.from({ length: 12 }).map((_, i) => {
                  const angle = (i / 12) * Math.PI * 2
                  const x1 = 100 + Math.cos(angle) * 40
                  const y1 = 100 + Math.sin(angle) * 40
                  const x2 = 100 + Math.cos(angle) * 60
                  const y2 = 100 + Math.sin(angle) * 60
                  return (
                    <line
                      key={i}
                      x1={x1}
                      y1={y1}
                      x2={x2}
                      y2={y2}
                      stroke="currentColor"
                      strokeWidth="1"
                      opacity="0.5"
                    />
                  )
                })}
              </g>
            )}

            {variant === "tube" && (
              <g transform={`rotate(${rotation} 100 100)`}>
                <ellipse
                  cx="100"
                  cy="70"
                  rx="50"
                  ry="20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                />
                <ellipse
                  cx="100"
                  cy="130"
                  rx="50"
                  ry="20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                />
                <ellipse
                  cx="100"
                  cy="70"
                  rx="35"
                  ry="14"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                />
                <ellipse
                  cx="100"
                  cy="130"
                  rx="35"
                  ry="14"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                />
                <line
                  x1="50"
                  y1="70"
                  x2="50"
                  y2="130"
                  stroke="currentColor"
                  strokeWidth="1"
                />
                <line
                  x1="150"
                  y1="70"
                  x2="150"
                  y2="130"
                  stroke="currentColor"
                  strokeWidth="1"
                />
                <line
                  x1="65"
                  y1="70"
                  x2="65"
                  y2="130"
                  stroke="currentColor"
                  strokeWidth="1"
                />
                <line
                  x1="135"
                  y1="70"
                  x2="135"
                  y2="130"
                  stroke="currentColor"
                  strokeWidth="1"
                />
              </g>
            )}

            {variant === "knot" && (
              <g>
                {Array.from({ length: 100 }).map((_, i) => {
                  const t = (i / 100) * Math.PI * 2 + rotation / 30
                  const p = 2
                  const q = 3
                  const r = Math.cos(q * t) + 2
                  const x = 100 + r * Math.cos(p * t) * 25
                  const y = 100 + r * Math.sin(p * t) * 25
                  const nextT = ((i + 1) / 100) * Math.PI * 2 + rotation / 30
                  const nextR = Math.cos(q * nextT) + 2
                  const nextX = 100 + nextR * Math.cos(p * nextT) * 25
                  const nextY = 100 + nextR * Math.sin(p * nextT) * 25
                  return (
                    <line
                      key={i}
                      x1={x}
                      y1={y}
                      x2={nextX}
                      y2={nextY}
                      stroke="currentColor"
                      strokeWidth="1"
                      opacity={0.7}
                    />
                  )
                })}
              </g>
            )}

            {variant === "grid" && (
              <g transform={`rotate(${rotation} 100 100)`}>
                {Array.from({ length: 9 }).map((_, i) => {
                  const offset = 30 + i * 15
                  return (
                    <React.Fragment key={i}>
                      <line
                        x1="30"
                        y1={offset}
                        x2="170"
                        y2={offset}
                        stroke="currentColor"
                        strokeWidth="1"
                        opacity={0.3 + i * 0.08}
                      />
                      <line
                        x1={offset}
                        y1="30"
                        x2={offset}
                        y2="170"
                        stroke="currentColor"
                        strokeWidth="1"
                        opacity={0.3 + i * 0.08}
                      />
                    </React.Fragment>
                  )
                })}
                <path
                  d="M 30 30 L 50 20 L 190 20 L 170 30 Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                />
                <path
                  d="M 170 30 L 190 20 L 190 160 L 170 170 Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                />
              </g>
            )}

            {variant === "prism" && (
              <g transform={`rotate(${rotation} 100 100)`}>
                <path
                  d="M 100 50 L 150 130 L 50 130 Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                />
                <path
                  d="M 120 40 L 170 120 L 70 120 Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                />
                <line
                  x1="100"
                  y1="50"
                  x2="120"
                  y2="40"
                  stroke="currentColor"
                  strokeWidth="1"
                />
                <line
                  x1="150"
                  y1="130"
                  x2="170"
                  y2="120"
                  stroke="currentColor"
                  strokeWidth="1"
                />
                <line
                  x1="50"
                  y1="130"
                  x2="70"
                  y2="120"
                  stroke="currentColor"
                  strokeWidth="1"
                />
              </g>
            )}

            {variant === "star" && (
              <g transform={`rotate(${rotation} 100 100)`}>
                {Array.from({ length: 5 }).map((_, i) => {
                  const angle = (i / 5) * Math.PI * 2 - Math.PI / 2
                  const x1 = 100 + Math.cos(angle) * 60
                  const y1 = 100 + Math.sin(angle) * 60
                  const nextAngle = ((i + 2) / 5) * Math.PI * 2 - Math.PI / 2
                  const x2 = 100 + Math.cos(nextAngle) * 60
                  const y2 = 100 + Math.sin(nextAngle) * 60
                  return (
                    <line
                      key={i}
                      x1={x1}
                      y1={y1}
                      x2={x2}
                      y2={y2}
                      stroke="currentColor"
                      strokeWidth="1"
                    />
                  )
                })}
                {Array.from({ length: 5 }).map((_, i) => {
                  const angle = (i / 5) * Math.PI * 2 - Math.PI / 2
                  const x = 100 + Math.cos(angle) * 60
                  const y = 100 + Math.sin(angle) * 60
                  return (
                    <line
                      key={`inner-${i}`}
                      x1="100"
                      y1="100"
                      x2={x}
                      y2={y}
                      stroke="currentColor"
                      strokeWidth="1"
                      opacity="0.5"
                    />
                  )
                })}
              </g>
            )}

            {variant === "capsule" && (
              <g transform={`rotate(${rotation} 100 100)`}>
                <line
                  x1="70"
                  y1="70"
                  x2="70"
                  y2="130"
                  stroke="currentColor"
                  strokeWidth="1"
                />
                <line
                  x1="130"
                  y1="70"
                  x2="130"
                  y2="130"
                  stroke="currentColor"
                  strokeWidth="1"
                />
                <path
                  d="M 70 70 Q 100 50 130 70"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                />
                <path
                  d="M 70 130 Q 100 150 130 130"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                />
                <ellipse
                  cx="100"
                  cy="70"
                  rx="30"
                  ry="15"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                />
                <ellipse
                  cx="100"
                  cy="130"
                  rx="30"
                  ry="15"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                />
              </g>
            )}
          </svg>
        )}
      </div>
    )
  }
)
HudWireframe.displayName = "HudWireframe"

export { HudWireframe }
