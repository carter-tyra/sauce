import { useEffect, useState } from "react"

// Technical Circular HUD - Inspired by Image 3
const CircularHUD: React.FC<{ size?: number }> = ({ size = 400 }) => {
  const [rotation, setRotation] = useState(0)
  const [pulse, setPulse] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setRotation((prev) => (prev + 0.3) % 360)
      setPulse((prev) => (prev + 0.05) % (Math.PI * 2))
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
      <rect width="400" height="400" fill="#0a0a0a" />

      {/* Noise texture */}
      {Array.from({ length: 150 }).map((_, i) => (
        <circle
          key={`noise-${i}`}
          cx={Math.random() * 400}
          cy={Math.random() * 400}
          r="0.5"
          fill="#1a1a1a"
          opacity={Math.random() * 0.4}
        />
      ))}

      {/* Outer frame */}
      <rect
        x="10"
        y="10"
        width="380"
        height="380"
        fill="none"
        stroke="#333"
        strokeWidth="1"
        opacity="0.5"
      />

      {/* Corner details */}
      {[
        [20, 20],
        [370, 20],
        [370, 370],
        [20, 370],
      ].map(([x, y], i) => {
        const flipX = x > 200 ? -1 : 1
        const flipY = y > 200 ? -1 : 1
        return (
          <g
            key={`corner-detail-${i}`}
            transform={`translate(${x}, ${y}) scale(${flipX}, ${flipY})`}
          >
            <path d="M 0 0 L 0 25 M 0 0 L 25 0" stroke="#555" strokeWidth="2" />
            <path d="M 5 5 L 5 15 M 5 5 L 15 5" stroke="#444" strokeWidth="1" />
            <line x1="0" y1="30" x2="0" y2="35" stroke="#444" strokeWidth="1" />
            <line x1="30" y1="0" x2="35" y2="0" stroke="#444" strokeWidth="1" />
            <circle cx="10" cy="10" r="2" fill="#555" />
          </g>
        )
      })}

      {/* Concentric circles - multiple layers */}
      {[180, 160, 140, 120, 100, 80, 60, 40].map((r, i) => (
        <circle
          key={`circle-${i}`}
          cx="200"
          cy="200"
          r={r}
          fill="none"
          stroke={i % 2 === 0 ? "#333" : "#444"}
          strokeWidth={i === 0 ? "2" : "0.5"}
          opacity={0.3 + i * 0.05}
        />
      ))}

      {/* Circuit-like connecting lines */}
      <g opacity="0.4">
        <path
          d="M 50 200 L 80 200 L 90 210 L 90 230"
          fill="none"
          stroke="#444"
          strokeWidth="1"
        />
        <path
          d="M 350 200 L 320 200 L 310 190 L 310 170"
          fill="none"
          stroke="#444"
          strokeWidth="1"
        />
        <path
          d="M 200 50 L 200 80 L 190 90 L 170 90"
          fill="none"
          stroke="#444"
          strokeWidth="1"
        />
        <path
          d="M 200 350 L 200 320 L 210 310 L 230 310"
          fill="none"
          stroke="#444"
          strokeWidth="1"
        />

        {/* Connection nodes */}
        {[
          [50, 200],
          [350, 200],
          [200, 50],
          [200, 350],
        ].map(([x, y], i) => (
          <g key={`node-${i}`}>
            <circle cx={x} cy={y} r="3" fill="#555" />
            <circle
              cx={x}
              cy={y}
              r="6"
              fill="none"
              stroke="#555"
              strokeWidth="0.5"
              opacity="0.5"
            >
              <animate
                attributeName="r"
                values="6;10;6"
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
      </g>

      {/* Degree markings around main circle */}
      {Array.from({ length: 360 }).map((_, i) => {
        if (i % 5 !== 0) return null
        const angle = (i * Math.PI) / 180
        const isLarge = i % 30 === 0
        const isMajor = i % 90 === 0
        const r1 = 180
        const r2 = isLarge ? 170 : 175
        const x1 = 200 + r1 * Math.cos(angle - Math.PI / 2)
        const y1 = 200 + r1 * Math.sin(angle - Math.PI / 2)
        const x2 = 200 + r2 * Math.cos(angle - Math.PI / 2)
        const y2 = 200 + r2 * Math.sin(angle - Math.PI / 2)

        return (
          <g key={`degree-${i}`}>
            <line
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={isMajor ? "#666" : "#555"}
              strokeWidth={isMajor ? "2" : isLarge ? "1" : "0.5"}
              opacity="0.6"
            />
            {isMajor && (
              <text
                x={200 + 155 * Math.cos(angle - Math.PI / 2)}
                y={200 + 155 * Math.sin(angle - Math.PI / 2) + 4}
                fill="#666"
                fontSize="10"
                fontFamily="monospace"
                textAnchor="middle"
              >
                {i}
              </text>
            )}
          </g>
        )
      })}

      {/* Rotating scanner ring */}
      <g transform={`rotate(${rotation} 200 200)`} opacity="0.6">
        <circle
          cx="200"
          cy="200"
          r="130"
          fill="none"
          stroke="#555"
          strokeWidth="1"
          strokeDasharray="10 5"
        />
        <line x1="200" y1="70" x2="200" y2="60" stroke="#666" strokeWidth="2" />
        <circle cx="200" cy="60" r="3" fill="#777">
          <animate
            attributeName="r"
            values="3;5;3"
            dur="1s"
            repeatCount="indefinite"
          />
        </circle>

        {/* Secondary indicators */}
        {[45, 135, 225, 315].map((deg, i) => {
          const angle = (deg * Math.PI) / 180
          const x = 200 + 130 * Math.cos(angle - Math.PI / 2)
          const y = 200 + 130 * Math.sin(angle - Math.PI / 2)
          return (
            <circle
              key={`indicator-${i}`}
              cx={x}
              cy={y}
              r="2"
              fill="#555"
              opacity="0.7"
            />
          )
        })}
      </g>

      {/* Central HUD elements */}
      <g>
        {/* Center crosshair */}
        <circle
          cx="200"
          cy="200"
          r="15"
          fill="none"
          stroke="#666"
          strokeWidth="2"
          opacity="0.8"
        />
        <line
          x1="185"
          y1="200"
          x2="195"
          y2="200"
          stroke="#666"
          strokeWidth="1.5"
          opacity="0.8"
        />
        <line
          x1="205"
          y1="200"
          x2="215"
          y2="200"
          stroke="#666"
          strokeWidth="1.5"
          opacity="0.8"
        />
        <line
          x1="200"
          y1="185"
          x2="200"
          y2="195"
          stroke="#666"
          strokeWidth="1.5"
          opacity="0.8"
        />
        <line
          x1="200"
          y1="205"
          x2="200"
          y2="215"
          stroke="#666"
          strokeWidth="1.5"
          opacity="0.8"
        />
        <circle cx="200" cy="200" r="3" fill="#888" />

        {/* Diamond markers at cardinal directions */}
        {[0, 90, 180, 270].map((deg, i) => {
          const angle = (deg * Math.PI) / 180
          const dist = 45
          const x = 200 + dist * Math.cos(angle - Math.PI / 2)
          const y = 200 + dist * Math.sin(angle - Math.PI / 2)
          return (
            <g key={`diamond-${i}`}>
              <path
                d={`M ${x} ${y - 5} L ${x + 5} ${y} L ${x} ${y + 5} L ${x - 5} ${y} Z`}
                fill="none"
                stroke="#666"
                strokeWidth="1"
                opacity="0.7"
              />
              <circle cx={x} cy={y} r="2" fill="#555" />
            </g>
          )
        })}
      </g>

      {/* Data readout boxes */}
      <g opacity="0.8">
        <rect
          x="30"
          y="180"
          width="60"
          height="40"
          fill="#0a0a0a"
          fillOpacity="0.9"
          stroke="#555"
          strokeWidth="1"
        />
        <text x="35" y="193" fill="#555" fontSize="7" fontFamily="monospace">
          LAYER
        </text>
        <text x="35" y="205" fill="#666" fontSize="9" fontFamily="monospace">
          STATUS 01
        </text>
        <line
          x1="35"
          y1="210"
          x2="85"
          y2="210"
          stroke="#444"
          strokeWidth="0.5"
        />
        <text x="35" y="218" fill="#555" fontSize="7" fontFamily="monospace">
          04
        </text>

        {/* Mini indicators */}
        <circle cx="75" cy="215" r="2" fill="#666">
          <animate
            attributeName="opacity"
            values="0.3;1;0.3"
            dur="1.5s"
            repeatCount="indefinite"
          />
        </circle>
      </g>

      <g opacity="0.8">
        <rect
          x="310"
          y="180"
          width="60"
          height="40"
          fill="#0a0a0a"
          fillOpacity="0.9"
          stroke="#555"
          strokeWidth="1"
        />
        <text x="315" y="193" fill="#555" fontSize="7" fontFamily="monospace">
          SYNC
        </text>
        <rect
          x="315"
          y="197"
          width="50"
          height="4"
          fill="#222"
          stroke="#444"
          strokeWidth="0.5"
        />
        <rect
          x="315"
          y="197"
          width={25 + Math.sin(pulse) * 10}
          height="4"
          fill="#666"
          opacity="0.7"
        />
        <text x="315" y="213" fill="#555" fontSize="8" fontFamily="monospace">
          67%
        </text>
      </g>

      {/* Small technical details scattered */}
      <g opacity="0.5">
        <rect
          x="60"
          y="60"
          width="20"
          height="15"
          fill="none"
          stroke="#444"
          strokeWidth="0.5"
        />
        <line x1="65" y1="63" x2="75" y2="63" stroke="#444" strokeWidth="0.5" />
        <line x1="65" y1="67" x2="72" y2="67" stroke="#444" strokeWidth="0.5" />
        <line x1="65" y1="71" x2="73" y2="71" stroke="#444" strokeWidth="0.5" />

        <rect
          x="320"
          y="60"
          width="20"
          height="15"
          fill="none"
          stroke="#444"
          strokeWidth="0.5"
        />
        <circle
          cx="330"
          cy="67.5"
          r="4"
          fill="none"
          stroke="#444"
          strokeWidth="0.5"
        />

        <rect
          x="60"
          y="325"
          width="15"
          height="15"
          fill="none"
          stroke="#444"
          strokeWidth="0.5"
        />
        <path
          d="M 62 327 L 73 338 M 73 327 L 62 338"
          stroke="#444"
          strokeWidth="0.5"
        />

        <rect
          x="325"
          y="325"
          width="15"
          height="15"
          fill="none"
          stroke="#444"
          strokeWidth="0.5"
        />
        <circle
          cx="332.5"
          cy="332.5"
          r="3"
          fill="none"
          stroke="#444"
          strokeWidth="0.5"
        />
        <circle
          cx="332.5"
          cy="332.5"
          r="5"
          fill="none"
          stroke="#444"
          strokeWidth="0.5"
        />
      </g>

      {/* Vertical text labels */}
      <g opacity="0.6">
        <text
          x="25"
          y="100"
          fill="#555"
          fontSize="12"
          fontFamily="monospace"
          writingMode="tb"
        >
          VKRT
        </text>
        <text
          x="375"
          y="100"
          fill="#555"
          fontSize="12"
          fontFamily="monospace"
          writingMode="tb"
        >
          RTCL
        </text>
      </g>

      {/* Additional circuit traces */}
      <g opacity="0.3" stroke="#444" strokeWidth="0.5" fill="none">
        <path d="M 100 100 L 120 100 L 125 105 L 125 120" />
        <path d="M 300 100 L 280 100 L 275 105 L 275 120" />
        <path d="M 100 300 L 120 300 L 125 295 L 125 280" />
        <path d="M 300 300 L 280 300 L 275 295 L 275 280" />

        {/* Small connection dots */}
        {[
          [100, 100],
          [300, 100],
          [300, 300],
          [100, 300],
        ].map(([x, y], i) => (
          <circle key={`dot-${i}`} cx={x} cy={y} r="1.5" fill="#444" />
        ))}
      </g>
    </svg>
  )
}
