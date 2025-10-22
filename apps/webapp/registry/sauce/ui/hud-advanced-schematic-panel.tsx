"use client"

// Advanced Schematic Panel
import { useEffect, useState } from "react"

const HudAdvancedSchematicPanel: React.FC<{
  width?: number
  height?: number
}> = ({ width = 600, height = 400 }) => {
  const [pulse, setPulse] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setPulse((prev) => (prev + 0.1) % (Math.PI * 2))
    }, 50)
    return () => clearInterval(interval)
  }, [])

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className="hud-element"
    >
      <rect width={width} height={height} fill="#0a0a0a" />

      {/* Complex circuit board background */}
      <g opacity="0.3" stroke="#333" strokeWidth="0.5" fill="none">
        {/* Horizontal traces */}
        <path d="M 50 100 L 150 100 L 165 115 L 165 150" />
        <path d="M 50 150 L 120 150 L 135 165 L 200 165" />
        <path d="M 50 200 L 100 200 L 115 215 L 180 215" />
        <path d="M 400 100 L 500 100 L 515 115 L 515 180" />
        <path d="M 400 200 L 480 200 L 495 185 L 550 185" />

        {/* Vertical traces */}
        <path d="M 200 50 L 200 120 L 215 135 L 280 135" />
        <path d="M 300 50 L 300 150 L 285 165 L 285 220" />
        <path d="M 450 50 L 450 130 L 465 145 L 520 145" />

        {/* Angled connections */}
        <path d="M 150 250 L 200 200 L 250 200" />
        <path d="M 350 250 L 400 200 L 450 200" />
        <path d="M 250 300 L 300 250 L 350 250" />
      </g>

      {/* Connection nodes */}
      {[
        [150, 100],
        [165, 150],
        [200, 165],
        [180, 215],
        [500, 100],
        [515, 180],
        [550, 185],
        [200, 120],
        [280, 135],
        [300, 150],
        [285, 220],
        [450, 130],
        [520, 145],
        [200, 200],
        [250, 200],
        [400, 200],
        [450, 200],
        [300, 250],
        [350, 250],
      ].map(([x, y], i) => (
        <g key={`node-${i}`} opacity="0.6">
          <circle
            cx={x}
            cy={y}
            r="3"
            fill="#444"
            stroke="#555"
            strokeWidth="0.5"
          />
          <circle
            cx={x}
            cy={y}
            r="6"
            fill="none"
            stroke="#444"
            strokeWidth="0.5"
          >
            <animate
              attributeName="r"
              values="6;9;6"
              dur="3s"
              begin={`${i * 0.2}s`}
              repeatCount="indefinite"
            />
            <animate
              attributeName="opacity"
              values="0.3;0;0.3"
              dur="3s"
              begin={`${i * 0.2}s`}
              repeatCount="indefinite"
            />
          </circle>
        </g>
      ))}

      {/* Main frame */}
      <rect
        x="20"
        y="20"
        width={width - 40}
        height={height - 40}
        fill="none"
        stroke="#444"
        strokeWidth="1"
      />

      {/* Corner details - elaborate */}
      {[
        [30, 30],
        [width - 30, 30],
        [width - 30, height - 30],
        [30, height - 30],
      ].map(([x, y], i) => {
        const fx = x < width / 2 ? 1 : -1
        const fy = y < height / 2 ? 1 : -1
        return (
          <g key={`corner-${i}`} opacity="0.8">
            <path
              d={`M ${x} ${y} L ${x + 25 * fx} ${y} L ${x + 25 * fx} ${y + 5 * fy}`}
              stroke="#666"
              strokeWidth="2"
              fill="none"
            />
            <path
              d={`M ${x} ${y} L ${x} ${y + 25 * fy} L ${x + 5 * fx} ${y + 25 * fy}`}
              stroke="#666"
              strokeWidth="2"
              fill="none"
            />
            <circle cx={x} cy={y} r="4" fill="#666" />
            <circle cx={x + 15 * fx} cy={y + 15 * fy} r="2" fill="#555" />
            <rect
              x={x + (fx > 0 ? 8 : -18)}
              y={y + (fy > 0 ? 8 : -18)}
              width="10"
              height="10"
              fill="none"
              stroke="#555"
              strokeWidth="0.5"
            />
          </g>
        )
      })}

      {/* Central technical display */}
      <g transform="translate(250, 150)">
        {/* Outer ring */}
        <circle
          cx="50"
          cy="50"
          r="80"
          fill="none"
          stroke="#444"
          strokeWidth="1"
        />
        <circle
          cx="50"
          cy="50"
          r="75"
          fill="none"
          stroke="#333"
          strokeWidth="0.5"
          strokeDasharray="5 5"
        >
          <animateTransform
            attributeName="transform"
            type="rotate"
            from="0 50 50"
            to="360 50 50"
            dur="20s"
            repeatCount="indefinite"
          />
        </circle>

        {/* Middle rings */}
        <circle
          cx="50"
          cy="50"
          r="60"
          fill="none"
          stroke="#555"
          strokeWidth="0.5"
        />
        <circle
          cx="50"
          cy="50"
          r="45"
          fill="none"
          stroke="#444"
          strokeWidth="1"
        />

        {/* Inner detail */}
        <circle
          cx="50"
          cy="50"
          r="30"
          fill="#0a0a0a"
          stroke="#666"
          strokeWidth="2"
        />

        {/* Center cross */}
        <line x1="50" y1="25" x2="50" y2="45" stroke="#666" strokeWidth="2" />
        <line x1="50" y1="55" x2="50" y2="75" stroke="#666" strokeWidth="2" />
        <line x1="25" y1="50" x2="45" y2="50" stroke="#666" strokeWidth="2" />
        <line x1="55" y1="50" x2="75" y2="50" stroke="#666" strokeWidth="2" />

        {/* Center point */}
        <circle cx="50" cy="50" r="5" fill="#888">
          <animate
            attributeName="r"
            values="5;7;5"
            dur="2s"
            repeatCount="indefinite"
          />
        </circle>

        {/* Radial indicators */}
        {Array.from({ length: 8 }).map((_, i) => {
          const angle = (i * 45 * Math.PI) / 180
          const x1 = 50 + 45 * Math.cos(angle)
          const y1 = 50 + 45 * Math.sin(angle)
          const x2 = 50 + 60 * Math.cos(angle)
          const y2 = 50 + 60 * Math.sin(angle)
          return (
            <g key={`radial-${i}`}>
              <line
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="#555"
                strokeWidth="1"
              />
              <circle cx={x2} cy={y2} r="3" fill="#555" />
            </g>
          )
        })}

        {/* Orbital dots */}
        {Array.from({ length: 4 }).map((_, i) => {
          const angle = ((i * 90 + pulse * 50) * Math.PI) / 180
          const x = 50 + 75 * Math.cos(angle)
          const y = 50 + 75 * Math.sin(angle)
          return (
            <circle
              key={`orbit-${i}`}
              cx={x}
              cy={y}
              r="3"
              fill="#777"
              opacity="0.8"
            />
          )
        })}
      </g>

      {/* Data blocks around the display */}
      <g transform="translate(70, 80)" opacity="0.8">
        <rect
          x="0"
          y="0"
          width="100"
          height="50"
          fill="#0a0a0a"
          stroke="#555"
          strokeWidth="1"
        />
        <text x="5" y="15" fill="#555" fontSize="8" fontFamily="monospace">
          LAYER STATUS 01
        </text>
        <line x1="5" y1="20" x2="95" y2="20" stroke="#444" strokeWidth="0.5" />
        <text x="5" y="32" fill="#666" fontSize="10" fontFamily="monospace">
          04
        </text>
        <text x="25" y="32" fill="#555" fontSize="8" fontFamily="monospace">
          ACTIVE
        </text>
        <text x="5" y="45" fill="#555" fontSize="7" fontFamily="monospace">
          SYNC: 100%
        </text>

        {/* Mini indicators */}
        <g transform="translate(70, 25)">
          {[0, 1, 2].map((i) => (
            <circle
              key={`ind-${i}`}
              cx={i * 8}
              cy="0"
              r="2"
              fill={i === 1 ? "#777" : "#444"}
              opacity="0.8"
            />
          ))}
        </g>
      </g>

      <g transform="translate(430, 80)" opacity="0.8">
        <rect
          x="0"
          y="0"
          width="100"
          height="50"
          fill="#0a0a0a"
          stroke="#555"
          strokeWidth="1"
        />
        <text x="5" y="15" fill="#555" fontSize="8" fontFamily="monospace">
          POWER GRID
        </text>
        <line x1="5" y1="20" x2="95" y2="20" stroke="#444" strokeWidth="0.5" />

        {/* Mini bar chart */}
        {[45, 70, 55, 80, 65].map((h, i) => (
          <rect
            key={`bar-${i}`}
            x={10 + i * 16}
            y={45 - h * 0.3}
            width="10"
            height={h * 0.3}
            fill="none"
            stroke="#666"
            strokeWidth="1"
            opacity="0.7"
          />
        ))}
      </g>

      <g transform="translate(70, 270)" opacity="0.8">
        <rect
          x="0"
          y="0"
          width="100"
          height="60"
          fill="#0a0a0a"
          stroke="#555"
          strokeWidth="1"
        />
        <text x="5" y="15" fill="#555" fontSize="8" fontFamily="monospace">
          DIAGNOSTICS
        </text>
        <line x1="5" y1="20" x2="95" y2="20" stroke="#444" strokeWidth="0.5" />

        {/* Status items */}
        {["CPU", "MEM", "NET", "DSK"].map((label, i) => (
          <g key={`diag-${i}`} transform={`translate(5, ${30 + i * 7})`}>
            <text x="0" y="0" fill="#555" fontSize="6" fontFamily="monospace">
              {label}
            </text>
            <rect
              x="25"
              y="-5"
              width="65"
              height="5"
              fill="#222"
              stroke="#444"
              strokeWidth="0.3"
            />
            <rect
              x="25"
              y="-5"
              width={40 + Math.sin(pulse + i) * 20}
              height="5"
              fill="#666"
              opacity="0.6"
            />
          </g>
        ))}
      </g>

      <g transform="translate(430, 270)" opacity="0.8">
        <rect
          x="0"
          y="0"
          width="100"
          height="60"
          fill="#0a0a0a"
          stroke="#555"
          strokeWidth="1"
        />
        <text x="5" y="15" fill="#555" fontSize="8" fontFamily="monospace">
          TELEMETRY
        </text>
        <line x1="5" y1="20" x2="95" y2="20" stroke="#444" strokeWidth="0.5" />

        {/* Waveform display */}
        <polyline
          points={Array.from({ length: 20 })
            .map(
              (_, i) => `${10 + i * 4},${40 + Math.sin(pulse + i * 0.5) * 10}`
            )
            .join(" ")}
          fill="none"
          stroke="#666"
          strokeWidth="1"
          opacity="0.7"
        />

        <text x="5" y="57" fill="#555" fontSize="6" fontFamily="monospace">
          FREQ: 2.4GHz
        </text>
      </g>

      {/* Technical labels on sides */}
      <g opacity="0.6">
        <text
          x="10"
          y="200"
          fill="#555"
          fontSize="10"
          fontFamily="monospace"
          writingMode="tb"
        >
          RTCL 01
        </text>
        <text
          x={width - 10}
          y="200"
          fill="#555"
          fontSize="10"
          fontFamily="monospace"
          writingMode="tb"
        >
          MODULE
        </text>
      </g>

      {/* Additional technical markers */}
      <g opacity="0.5">
        {Array.from({ length: 12 }).map((_, i) => {
          const x = 60 + i * 45
          return (
            <g key={`marker-${i}`}>
              <line
                x1={x}
                y1="15"
                x2={x}
                y2="20"
                stroke="#444"
                strokeWidth="0.5"
              />
              <line
                x1={x}
                y1={height - 20}
                x2={x}
                y2={height - 15}
                stroke="#444"
                strokeWidth="0.5"
              />
            </g>
          )
        })}
      </g>

      {/* Floating data labels */}
      <g opacity="0.4">
        <text x="200" y="50" fill="#555" fontSize="6" fontFamily="monospace">
          01
        </text>
        <text x="350" y="50" fill="#555" fontSize="6" fontFamily="monospace">
          02
        </text>
        <text
          x="200"
          y={height - 40}
          fill="#555"
          fontSize="6"
          fontFamily="monospace"
        >
          03
        </text>
        <text
          x="350"
          y={height - 40}
          fill="#555"
          fontSize="6"
          fontFamily="monospace"
        >
          04
        </text>
      </g>
    </svg>
  )
}

export { HudAdvancedSchematicPanel }
