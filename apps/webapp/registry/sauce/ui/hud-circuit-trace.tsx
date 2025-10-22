"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

interface CircuitNode {
  id: string
  x: number
  y: number
  size?: number
}

interface CircuitPath {
  from: string
  to: string
  animated?: boolean
  delay?: number
}

interface HudCircuitTraceProps extends React.HTMLAttributes<HTMLDivElement> {
  nodes: CircuitNode[]
  paths: CircuitPath[]
  width?: number
  height?: number
  pulseSpeed?: number
}

export function HudCircuitTrace({
  className,
  nodes,
  paths,
  width = 600,
  height = 400,
  pulseSpeed = 2,
  ...props
}: HudCircuitTraceProps) {
  return (
    <div
      className={cn(
        "border-foreground/20 bg-background relative overflow-hidden border",
        className
      )}
      style={{ width, height }}
      {...props}
    >
      <svg className="h-full w-full" width={width} height={height}>
        <defs>
          <linearGradient id="pulse-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="currentColor" stopOpacity="0" />
            <stop offset="50%" stopColor="currentColor" stopOpacity="1" />
            <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
            <animate
              attributeName="x1"
              values="-100%;100%"
              dur={`${pulseSpeed}s`}
              repeatCount="indefinite"
            />
            <animate
              attributeName="x2"
              values="0%;200%"
              dur={`${pulseSpeed}s`}
              repeatCount="indefinite"
            />
          </linearGradient>
        </defs>

        {/* Draw paths */}
        {paths.map((path, index) => {
          const fromNode = nodes.find((n) => n.id === path.from)
          const toNode = nodes.find((n) => n.id === path.to)

          if (!fromNode || !toNode) return null

          // Create organic path with curves
          const midX = (fromNode.x + toNode.x) / 2
          const midY = (fromNode.y + toNode.y) / 2
          const offsetX = (Math.random() - 0.5) * 50
          const offsetY = (Math.random() - 0.5) * 50

          const pathData = `M ${fromNode.x} ${fromNode.y} Q ${midX + offsetX} ${midY + offsetY} ${toNode.x} ${toNode.y}`

          return (
            <g key={index}>
              {/* Base path */}
              <path
                d={pathData}
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
                opacity={0.3}
              />
              {/* Animated pulse */}
              {path.animated && (
                <path
                  d={pathData}
                  fill="none"
                  stroke="url(#pulse-gradient)"
                  strokeWidth="2"
                  style={{
                    animationDelay: `${path.delay || 0}s`,
                  }}
                />
              )}
            </g>
          )
        })}

        {/* Draw nodes */}
        {nodes.map((node) => (
          <g key={node.id}>
            <circle
              cx={node.x}
              cy={node.y}
              r={node.size || 4}
              fill="currentColor"
              stroke="currentColor"
              strokeWidth="2"
            />
            <circle
              cx={node.x}
              cy={node.y}
              r={(node.size || 4) + 4}
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              opacity={0.3}
            />
          </g>
        ))}
      </svg>

      {/* Grid background */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:20px_20px]" />
    </div>
  )
}
