"use client"

import { useEffect, useState } from "react"

// Dashboard Data Panel - Inspired by Image 2
const HudDashboardDataPanel: React.FC<{ width?: number; height?: number }> = ({
  width = 500,
  height = 300,
}) => {
  const [dataValues, setDataValues] = useState({
    pwr: 329,
    aux: 206,
    sys: 453,
    net: 512,
  })

  useEffect(() => {
    const interval = setInterval(() => {
      setDataValues((prev) => ({
        pwr: prev.pwr + (Math.random() - 0.5) * 10,
        aux: prev.aux + (Math.random() - 0.5) * 8,
        sys: prev.sys + (Math.random() - 0.5) * 12,
        net: prev.net + (Math.random() - 0.5) * 15,
      }))
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className="hud-element"
    >
      <rect width={width} height={height} fill="#0d0d0d" />

      {/* Curved top section */}
      <path
        d="M 0 0 Q 250 40 500 0 L 500 100 L 0 100 Z"
        fill="#0a0a0a"
        stroke="#333"
        strokeWidth="0.5"
      />

      {/* Curved arc indicator */}
      <path
        d="M 50 50 Q 250 20 450 50"
        fill="none"
        stroke="#444"
        strokeWidth="1"
        strokeDasharray="5 3"
      />

      {/* Top measurement ticks */}
      <g opacity="0.6">
        {Array.from({ length: 50 }).map((_, i) => {
          const x = 50 + i * 8
          const y = 50 - Math.sin((i / 50) * Math.PI) * 30
          const isLarge = i % 5 === 0
          return (
            <line
              key={`tick-${i}`}
              x1={x}
              y1={y}
              x2={x}
              y2={y - (isLarge ? 5 : 3)}
              stroke="#555"
              strokeWidth="0.5"
            />
          )
        })}
      </g>

      {/* ICO 100.0 indicator */}
      <g transform="translate(420, 20)">
        <rect
          x="0"
          y="0"
          width="50"
          height="15"
          fill="#0a0a0a"
          stroke="#444"
          strokeWidth="0.5"
        />
        <text x="5" y="10" fill="#666" fontSize="8" fontFamily="monospace">
          ICO
        </text>
        <text
          x="45"
          y="10"
          fill="#777"
          fontSize="8"
          fontFamily="monospace"
          textAnchor="end"
        >
          100.0
        </text>
      </g>

      {/* Small indicators top left */}
      <g transform="translate(30, 25)" opacity="0.7">
        {Array.from({ length: 6 }).map((_, row) => (
          <g key={`row-${row}`}>
            {Array.from({ length: 5 }).map((_, col) => (
              <circle
                key={`dot-${col}`}
                cx={col * 4}
                cy={row * 4}
                r="0.8"
                fill={Math.random() > 0.5 ? "#555" : "#333"}
              />
            ))}
          </g>
        ))}
      </g>

      {/* Main data display boxes */}
      <g transform="translate(50, 120)">
        {/* Left data block */}
        <rect
          x="0"
          y="0"
          width="180"
          height="100"
          fill="#0a0a0a"
          stroke="#444"
          strokeWidth="1"
        />

        {/* Headers */}
        <g opacity="0.6">
          <text x="10" y="15" fill="#555" fontSize="7" fontFamily="monospace">
            PWR 00
          </text>
          <text x="50" y="15" fill="#555" fontSize="7" fontFamily="monospace">
            PWR 01
          </text>
          <text x="90" y="15" fill="#555" fontSize="7" fontFamily="monospace">
            PWR 02
          </text>
          <text x="130" y="15" fill="#555" fontSize="7" fontFamily="monospace">
            PWR 03
          </text>
        </g>

        {/* Main value display */}
        <g transform="translate(10, 35)">
          <text
            x="0"
            y="0"
            fill="#888"
            fontSize="32"
            fontFamily="monospace"
            fontWeight="bold"
          >
            {Math.floor(dataValues.sys)}
          </text>
          <text x="75" y="0" fill="#555" fontSize="16" fontFamily="monospace">
            031
          </text>
        </g>

        {/* Sub values with dashed lines */}
        <g opacity="0.7">
          <line
            x1="10"
            y1="75"
            x2="40"
            y2="75"
            stroke="#444"
            strokeWidth="0.5"
            strokeDasharray="2 2"
          />
          <text x="10" y="85" fill="#666" fontSize="10" fontFamily="monospace">
            183
          </text>

          <line
            x1="50"
            y1="75"
            x2="80"
            y2="75"
            stroke="#444"
            strokeWidth="0.5"
            strokeDasharray="2 2"
          />
          <text x="50" y="85" fill="#666" fontSize="10" fontFamily="monospace">
            {Math.floor(dataValues.sys)}
          </text>
        </g>
      </g>

      <g transform="translate(250, 120)">
        {/* Right data block */}
        <rect
          x="0"
          y="0"
          width="180"
          height="100"
          fill="#0a0a0a"
          stroke="#444"
          strokeWidth="1"
        />

        {/* Headers */}
        <g opacity="0.6">
          <text x="10" y="15" fill="#555" fontSize="7" fontFamily="monospace">
            AUX 00
          </text>
          <text x="50" y="15" fill="#555" fontSize="7" fontFamily="monospace">
            AUX 01
          </text>
          <text x="90" y="15" fill="#555" fontSize="7" fontFamily="monospace">
            AUX 02
          </text>
          <text x="130" y="15" fill="#555" fontSize="7" fontFamily="monospace">
            AUX 03
          </text>
        </g>

        {/* Main value display */}
        <g transform="translate(10, 35)">
          <text
            x="0"
            y="0"
            fill="#888"
            fontSize="32"
            fontFamily="monospace"
            fontWeight="bold"
          >
            {Math.floor(dataValues.pwr)}
          </text>
          <text x="75" y="0" fill="#555" fontSize="16" fontFamily="monospace">
            031
          </text>
        </g>

        {/* Sub values */}
        <g opacity="0.7">
          <line
            x1="10"
            y1="75"
            x2="40"
            y2="75"
            stroke="#444"
            strokeWidth="0.5"
            strokeDasharray="2 2"
          />
          <text x="10" y="85" fill="#666" fontSize="10" fontFamily="monospace">
            {Math.floor(dataValues.aux)}
          </text>

          <line
            x1="50"
            y1="75"
            x2="80"
            y2="75"
            stroke="#444"
            strokeWidth="0.5"
            strokeDasharray="2 2"
          />
          <text x="50" y="85" fill="#666" fontSize="10" fontFamily="monospace">
            512
          </text>
        </g>
      </g>

      {/* Circular control on right */}
      <g transform="translate(450, 180)">
        <circle
          cx="0"
          cy="0"
          r="40"
          fill="none"
          stroke="#333"
          strokeWidth="1"
        />
        <circle
          cx="0"
          cy="0"
          r="35"
          fill="none"
          stroke="#444"
          strokeWidth="0.5"
        />
        <circle
          cx="0"
          cy="0"
          r="25"
          fill="none"
          stroke="#444"
          strokeWidth="0.5"
        />
        <circle
          cx="0"
          cy="0"
          r="15"
          fill="none"
          stroke="#555"
          strokeWidth="1"
        />

        {/* Center dot */}
        <circle cx="0" cy="0" r="3" fill="#666" />

        {/* Small indicators around circle */}
        {[0, 90, 180, 270].map((angle, i) => {
          const rad = (angle * Math.PI) / 180
          const x = 35 * Math.cos(rad)
          const y = 35 * Math.sin(rad)
          return (
            <circle
              key={`circ-${i}`}
              cx={x}
              cy={y}
              r="2"
              fill="#555"
              opacity="0.7"
            />
          )
        })}

        {/* Tick marks */}
        {Array.from({ length: 12 }).map((_, i) => {
          const angle = (i * 30 * Math.PI) / 180
          const x1 = 40 * Math.cos(angle)
          const y1 = 40 * Math.sin(angle)
          const x2 = 43 * Math.cos(angle)
          const y2 = 43 * Math.sin(angle)
          return (
            <line
              key={`tick-circ-${i}`}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="#444"
              strokeWidth="0.5"
            />
          )
        })}
      </g>

      {/* Bottom control buttons */}
      <g transform="translate(150, 250)" opacity="0.8">
        {["LT", "LT", "B/D", "TC", "T"].map((label, i) => (
          <g key={`btn-${i}`} transform={`translate(${i * 50}, 0)`}>
            <circle
              cx="15"
              cy="15"
              r="12"
              fill="none"
              stroke="#555"
              strokeWidth="1"
            />
            <circle
              cx="15"
              cy="15"
              r="8"
              fill="none"
              stroke="#444"
              strokeWidth="0.5"
            />
            <text
              x="15"
              y="19"
              fill="#666"
              fontSize="7"
              fontFamily="monospace"
              textAnchor="middle"
            >
              {label}
            </text>
          </g>
        ))}
      </g>

      {/* Additional data indicators */}
      <g transform="translate(20, 120)" opacity="0.6">
        <rect
          x="0"
          y="0"
          width="15"
          height="60"
          fill="none"
          stroke="#444"
          strokeWidth="0.5"
        />
        <text
          x="7.5"
          y="35"
          fill="#555"
          fontSize="7"
          fontFamily="monospace"
          textAnchor="middle"
          writingMode="tb"
        >
          DATA
        </text>
      </g>

      {/* Right side labels */}
      <g transform="translate(480, 120)" opacity="0.6">
        <text x="0" y="20" fill="#555" fontSize="7" fontFamily="monospace">
          NEW
        </text>
        <text x="0" y="35" fill="#555" fontSize="7" fontFamily="monospace">
          3/3
        </text>
      </g>

      {/* Grid pattern overlay */}
      <g opacity="0.1">
        {Array.from({ length: 30 }).map((_, i) => (
          <line
            key={`grid-h-${i}`}
            x1="0"
            y1={i * 10}
            x2={width}
            y2={i * 10}
            stroke="#444"
            strokeWidth="0.3"
          />
        ))}
        {Array.from({ length: 50 }).map((_, i) => (
          <line
            key={`grid-v-${i}`}
            x1={i * 10}
            y1="0"
            x2={i * 10}
            y2={height}
            stroke="#444"
            strokeWidth="0.3"
          />
        ))}
      </g>
    </svg>
  )
}

export { HudDashboardDataPanel }
