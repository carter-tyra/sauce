"use client"

import React, { useEffect, useState } from "react"

// Military Targeting Reticle - Inspired by Image 1
const HudTargetingReticle: React.FC<{ size?: number; locked?: boolean }> = ({
  size = 400,
  locked = false,
}) => {
  const [rotation, setRotation] = useState(0)
  const [scanLine, setScanLine] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setRotation((prev) => (prev + 0.5) % 360)
      setScanLine((prev) => (prev + 2) % 100)
    }, 30)
    return () => clearInterval(interval)
  }, [])

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 400 400"
      className="hud-element"
    >
      <defs>
        <linearGradient id="fadeGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#666" stopOpacity="0" />
          <stop offset="50%" stopColor="#666" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#666" stopOpacity="0" />
        </linearGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="1.5" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Background texture */}
      <rect width="400" height="400" fill="#0a0a0a" />

      {/* Noise pattern */}
      {Array.from({ length: 200 }).map((_, i) => (
        <circle
          key={`noise-${i}`}
          cx={Math.random() * 400}
          cy={Math.random() * 400}
          r="0.5"
          fill="#222"
          opacity={Math.random() * 0.3}
        />
      ))}

      {/* Compass markings at top */}
      <g opacity="0.7">
        <line
          x1="50"
          y1="20"
          x2="350"
          y2="20"
          stroke="#666"
          strokeWidth="0.5"
        />
        {Array.from({ length: 31 }).map((_, i) => {
          const x = 50 + i * 10
          const isLarge = i % 5 === 0
          return (
            <g key={`compass-${i}`}>
              <line
                x1={x}
                y1="20"
                x2={x}
                y2={isLarge ? 15 : 17}
                stroke="#666"
                strokeWidth="0.5"
              />
              {isLarge && (
                <text
                  x={x}
                  y="12"
                  fill="#666"
                  fontSize="6"
                  textAnchor="middle"
                  fontFamily="monospace"
                >
                  {i % 10 === 0 ? ["W", "N", "E"][i / 10] : ""}
                </text>
              )}
            </g>
          )
        })}
      </g>

      {/* Side compass */}
      <g opacity="0.7">
        <line
          x1="380"
          y1="50"
          x2="380"
          y2="350"
          stroke="#666"
          strokeWidth="0.5"
        />
        {Array.from({ length: 31 }).map((_, i) => {
          const y = 50 + i * 10
          const isLarge = i % 5 === 0
          return (
            <line
              key={`side-${i}`}
              x1="380"
              y1={y}
              x2={isLarge ? 385 : 383}
              y2={y}
              stroke="#666"
              strokeWidth="0.5"
            />
          )
        })}
        <text x="390" y="30" fill="#666" fontSize="8" fontFamily="monospace">
          F
        </text>
      </g>

      {/* Main crosshair - full screen */}
      <line
        x1="200"
        y1="0"
        x2="200"
        y2="90"
        stroke="#666"
        strokeWidth="1"
        opacity="0.6"
      />
      <line
        x1="200"
        y1="310"
        x2="200"
        y2="400"
        stroke="#666"
        strokeWidth="1"
        opacity="0.6"
      />
      <line
        x1="0"
        y1="200"
        x2="90"
        y2="200"
        stroke="#666"
        strokeWidth="1"
        opacity="0.6"
      />
      <line
        x1="310"
        y1="200"
        x2="400"
        y2="200"
        stroke="#666"
        strokeWidth="1"
        opacity="0.6"
      />

      {/* Crosshair tick marks */}
      {[95, 100, 105, 295, 300, 305].map((y) => (
        <line
          key={`v-${y}`}
          x1="195"
          y1={y}
          x2="205"
          y2={y}
          stroke="#666"
          strokeWidth="0.5"
          opacity="0.5"
        />
      ))}
      {[95, 100, 105, 295, 300, 305].map((x) => (
        <line
          key={`h-${x}`}
          x1={x}
          y1="195"
          x2={x}
          y2="205"
          stroke="#666"
          strokeWidth="0.5"
          opacity="0.5"
        />
      ))}

      {/* Center circle */}
      <circle
        cx="200"
        cy="200"
        r="25"
        fill="none"
        stroke="#444"
        strokeWidth="1"
        opacity="0.4"
      />
      <circle
        cx="200"
        cy="200"
        r="8"
        fill="none"
        stroke="#666"
        strokeWidth="1.5"
        opacity="0.7"
      />

      {/* Main targeting square */}
      <rect
        x="110"
        y="110"
        width="180"
        height="180"
        fill="none"
        stroke="#666"
        strokeWidth="2.5"
        opacity="0.8"
      />

      {/* Inner detail squares */}
      <rect
        x="120"
        y="120"
        width="160"
        height="160"
        fill="none"
        stroke="#444"
        strokeWidth="1"
        opacity="0.4"
        strokeDasharray="4 4"
      />
      <rect
        x="140"
        y="140"
        width="120"
        height="120"
        fill="none"
        stroke="#444"
        strokeWidth="0.5"
        opacity="0.3"
      />

      {/* Corner brackets - detailed */}
      <g stroke="#888" strokeWidth="3" fill="none" opacity="0.9">
        <path d="M 110 125 L 110 110 L 125 110" />
        <path d="M 275 110 L 290 110 L 290 125" />
        <path d="M 290 275 L 290 290 L 275 290" />
        <path d="M 125 290 L 110 290 L 110 275" />
      </g>

      {/* Small corner markers */}
      {[
        [110, 110],
        [290, 110],
        [290, 290],
        [110, 290],
      ].map(([x, y], i) => (
        <g key={`corner-${i}`}>
          <circle cx={x} cy={y} r="3" fill="#888" opacity="0.8" />
          <circle
            cx={x}
            cy={y}
            r="5"
            fill="none"
            stroke="#888"
            strokeWidth="0.5"
            opacity="0.5"
          >
            <animate
              attributeName="r"
              values="5;8;5"
              dur="2s"
              begin={`${i * 0.5}s`}
              repeatCount="indefinite"
            />
            <animate
              attributeName="opacity"
              values="0.5;0;0.5"
              dur="2s"
              begin={`${i * 0.5}s`}
              repeatCount="indefinite"
            />
          </circle>
        </g>
      ))}

      {/* Rotating outer ring with gradations */}
      <g transform={`rotate(${rotation} 200 200)`}>
        <circle
          cx="200"
          cy="200"
          r="140"
          fill="none"
          stroke="#333"
          strokeWidth="1"
          opacity="0.3"
        />
        {Array.from({ length: 72 }).map((_, i) => {
          const angle = (i * 5 * Math.PI) / 180
          const isLarge = i % 6 === 0
          const r1 = 140
          const r2 = isLarge ? 135 : 137
          const x1 = 200 + r1 * Math.cos(angle - Math.PI / 2)
          const y1 = 200 + r1 * Math.sin(angle - Math.PI / 2)
          const x2 = 200 + r2 * Math.cos(angle - Math.PI / 2)
          const y2 = 200 + r2 * Math.sin(angle - Math.PI / 2)
          return (
            <line
              key={`ring-${i}`}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="#555"
              strokeWidth={isLarge ? "1" : "0.5"}
              opacity="0.6"
            />
          )
        })}

        {/* Scan line indicator */}
        <line
          x1="200"
          y1="200"
          x2="200"
          y2="60"
          stroke="#666"
          strokeWidth="2"
          opacity="0.8"
        />
        <circle cx="200" cy="60" r="4" fill="#888" opacity="0.9" />
      </g>

      {/* Static reference circles */}
      <circle
        cx="200"
        cy="200"
        r="100"
        fill="none"
        stroke="#333"
        strokeWidth="0.5"
        opacity="0.3"
        strokeDasharray="2 4"
      />
      <circle
        cx="200"
        cy="200"
        r="70"
        fill="none"
        stroke="#333"
        strokeWidth="0.5"
        opacity="0.25"
      />

      {/* Lock indicator box - top right */}
      {locked && (
        <g>
          <rect
            x="260"
            y="130"
            width="70"
            height="35"
            fill="#0a0a0a"
            fillOpacity="0.8"
            stroke="#666"
            strokeWidth="1"
          />
          <text
            x="265"
            y="143"
            fill="#888"
            fontSize="9"
            fontFamily="monospace"
            fontWeight="bold"
          >
            LOCKED
          </text>
          <text x="265" y="154" fill="#666" fontSize="7" fontFamily="monospace">
            TARGET 097
          </text>
          <rect
            x="265"
            y="158"
            width="55"
            height="3"
            fill="none"
            stroke="#555"
            strokeWidth="0.5"
          />
          <rect x="265" y="158" width="40" height="3" fill="#666" opacity="0.8">
            <animate
              attributeName="width"
              values="40;55;40"
              dur="1.5s"
              repeatCount="indefinite"
            />
          </rect>
        </g>
      )}

      {/* Gun select indicator */}
      <g>
        <rect
          x="150"
          y="25"
          width="100"
          height="15"
          fill="#0a0a0a"
          fillOpacity="0.8"
          stroke="#555"
          strokeWidth="0.5"
        />
        <text
          x="200"
          y="36"
          fill="#666"
          fontSize="10"
          fontFamily="monospace"
          textAnchor="middle"
        >
          M61 VULCAN
        </text>
      </g>

      {/* Additional targeting boxes */}
      <g opacity="0.6">
        <rect
          x="95"
          y="275"
          width="40"
          height="25"
          fill="none"
          stroke="#555"
          strokeWidth="1"
          strokeDasharray="2 2"
        />
        <text x="98" y="285" fill="#555" fontSize="7" fontFamily="monospace">
          TARGET
        </text>
        <text x="98" y="295" fill="#555" fontSize="8" fontFamily="monospace">
          025
        </text>
      </g>

      <g opacity="0.7">
        <rect
          x="260"
          y="250"
          width="45"
          height="30"
          fill="#0a0a0a"
          fillOpacity="0.7"
          stroke="#666"
          strokeWidth="1"
        />
        <text x="265" y="262" fill="#666" fontSize="7" fontFamily="monospace">
          TARGET 076
        </text>
        <rect
          x="275"
          y="267"
          width="15"
          height="15"
          fill="#222"
          stroke="#666"
          strokeWidth="1"
        />
        <circle cx="282.5" cy="274.5" r="3" fill="#666" />
      </g>

      {/* Direction indicator at bottom */}
      <g transform="translate(200, 370)">
        <polygon
          points="0,-8 -6,0 -2,0 -2,8 2,8 2,0 6,0"
          fill="#666"
          opacity="0.7"
        />
        <polygon points="-8,10 -6,15 -2,15 -2,10" fill="#555" opacity="0.6" />
        <polygon points="8,10 6,15 2,15 2,10" fill="#555" opacity="0.6" />
        <rect
          x="-12"
          y="18"
          width="8"
          height="8"
          fill="none"
          stroke="#555"
          strokeWidth="0.5"
        />
        <rect
          x="4"
          y="18"
          width="8"
          height="8"
          fill="none"
          stroke="#555"
          strokeWidth="0.5"
        />
        <polygon points="0,25 0,30 -3,28 3,28" fill="#555" opacity="0.6" />
      </g>

      {/* Scanning horizontal line effect */}
      <line
        x1="110"
        y1={110 + scanLine * 1.8}
        x2="290"
        y2={110 + scanLine * 1.8}
        stroke="url(#fadeGrad)"
        strokeWidth="1.5"
        opacity="0.4"
      />

      {/* Additional small details */}
      {Array.from({ length: 8 }).map((_, i) => {
        const angle = (i * 45 * Math.PI) / 180
        const x = 200 + 160 * Math.cos(angle - Math.PI / 2)
        const y = 200 + 160 * Math.sin(angle - Math.PI / 2)
        return (
          <g key={`detail-${i}`}>
            <circle cx={x} cy={y} r="2" fill="#555" opacity="0.5" />
            <line
              x1={x}
              y1={y}
              x2={200 + 145 * Math.cos(angle - Math.PI / 2)}
              y2={200 + 145 * Math.sin(angle - Math.PI / 2)}
              stroke="#444"
              strokeWidth="0.5"
              opacity="0.3"
            />
          </g>
        )
      })}
    </svg>
  )
}

export { HudTargetingReticle }
