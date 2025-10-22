"use client"

import { useEffect, useState } from "react"

// Glitch Typography HUD - Inspired by Image 4
const HudGlitchTypography: React.FC<{
  width?: number
  height?: number
  title?: string
}> = ({ width = 600, height = 800, title = "RUPTURE" }) => {
  const [glitch, setGlitch] = useState(0)
  const [scanY, setScanY] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setGlitch(Math.random() * 5)
      setScanY((prev) => (prev + 3) % height)
    }, 100)
    return () => clearInterval(interval)
  }, [height])

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className="hud-element"
    >
      <defs>
        <filter id="distort">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.05"
            numOctaves="3"
            result="noise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            scale="3"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>

        <linearGradient id="pinkGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#ff0066" />
          <stop offset="100%" stopColor="#ff0099" />
        </linearGradient>
      </defs>

      {/* Background */}
      <rect width={width} height={height} fill="#0a0a0a" />

      {/* Noise texture */}
      {Array.from({ length: 400 }).map((_, i) => (
        <circle
          key={`noise-${i}`}
          cx={Math.random() * width}
          cy={Math.random() * height}
          r="0.5"
          fill="#1a1a1a"
          opacity={Math.random() * 0.3}
        />
      ))}

      {/* Top pink bar */}
      <rect x="0" y="40" width={width} height="4" fill="url(#pinkGrad)" />
      <rect
        x="0"
        y="40"
        width={width}
        height="4"
        fill="url(#pinkGrad)"
        opacity="0.5"
      >
        <animate
          attributeName="opacity"
          values="0.5;0.8;0.5"
          dur="0.3s"
          repeatCount="indefinite"
        />
      </rect>

      {/* Glitchy main title */}
      <g>
        <text
          x={width / 2 + glitch}
          y="100"
          fill="#2a2a2a"
          fontSize="120"
          fontFamily="Arial Black, sans-serif"
          textAnchor="middle"
          fontWeight="900"
          letterSpacing="20"
        >
          {title}
        </text>
        <text
          x={width / 2 - glitch}
          y="100"
          fill="#ddd"
          fontSize="120"
          fontFamily="Arial Black, sans-serif"
          textAnchor="middle"
          fontWeight="900"
          letterSpacing="20"
        >
          {title}
        </text>

        {/* Glitch overlay bars */}
        {Array.from({ length: 5 }).map((_, i) => (
          <rect
            key={`glitch-${i}`}
            x={Math.random() * width}
            y={50 + Math.random() * 60}
            width={20 + Math.random() * 100}
            height="2"
            fill="#ff0066"
            opacity={Math.random() * 0.7}
          />
        ))}
      </g>

      {/* Distressed map texture */}
      <g opacity="0.15">
        <path
          d="M 50 150 Q 100 140 150 160 T 250 150 T 350 170 T 450 160 T 550 155"
          fill="none"
          stroke="#666"
          strokeWidth="1"
        />
        <path
          d="M 40 200 L 80 190 L 120 210 L 180 195 L 240 215 L 300 205 L 360 220 L 420 210 L 480 225 L 540 215"
          fill="none"
          stroke="#666"
          strokeWidth="0.5"
        />

        {/* Random landmass shapes */}
        {Array.from({ length: 8 }).map((_, i) => {
          const x = 50 + i * 70
          const y = 160 + Math.random() * 80
          return (
            <ellipse
              key={`land-${i}`}
              cx={x}
              cy={y}
              rx={10 + Math.random() * 30}
              ry={8 + Math.random() * 20}
              fill="none"
              stroke="#444"
              strokeWidth="0.5"
            />
          )
        })}
      </g>

      {/* Side decorative elements */}
      <g transform="translate(40, 300)">
        {/* Left circle panel */}
        <circle
          cx="60"
          cy="100"
          r="80"
          fill="none"
          stroke="#333"
          strokeWidth="1"
        />
        <circle
          cx="60"
          cy="100"
          r="70"
          fill="none"
          stroke="#444"
          strokeWidth="0.5"
        />
        <text
          x="60"
          y="50"
          fill="#666"
          fontSize="11"
          fontFamily="monospace"
          textAnchor="middle"
        >
          MARGINS MUTILATED
        </text>

        {/* Cross target */}
        <line
          x1="60"
          y1="60"
          x2="60"
          y2="140"
          stroke="#444"
          strokeWidth="1"
          opacity="0.5"
        />
        <line
          x1="20"
          y1="100"
          x2="100"
          y2="100"
          stroke="#444"
          strokeWidth="1"
          opacity="0.5"
        />

        {/* Corner markers */}
        <rect
          x="30"
          y="70"
          width="10"
          height="10"
          fill="none"
          stroke="#555"
          strokeWidth="1"
        />
        <rect
          x="80"
          y="70"
          width="10"
          height="10"
          fill="none"
          stroke="#555"
          strokeWidth="1"
        />
        <rect
          x="30"
          y="120"
          width="10"
          height="10"
          fill="none"
          stroke="#555"
          strokeWidth="1"
        />
        <rect
          x="80"
          y="120"
          width="10"
          height="10"
          fill="none"
          stroke="#555"
          strokeWidth="1"
        />

        {/* Small symbol */}
        <circle
          cx="60"
          cy="100"
          r="15"
          fill="none"
          stroke="#666"
          strokeWidth="2"
        />
        <path
          d="M 50 100 L 70 100 M 60 90 L 60 110"
          stroke="#666"
          strokeWidth="2"
        />
      </g>

      {/* Right circle panel - mirrored */}
      <g transform="translate(500, 300)">
        <circle
          cx="60"
          cy="100"
          r="80"
          fill="none"
          stroke="#333"
          strokeWidth="1"
        />
        <circle
          cx="60"
          cy="100"
          r="70"
          fill="none"
          stroke="#444"
          strokeWidth="0.5"
        />
        <text
          x="60"
          y="50"
          fill="#666"
          fontSize="11"
          fontFamily="monospace"
          textAnchor="middle"
        >
          MARGINS MUTILATED
        </text>

        <line
          x1="60"
          y1="60"
          x2="60"
          y2="140"
          stroke="#444"
          strokeWidth="1"
          opacity="0.5"
        />
        <line
          x1="20"
          y1="100"
          x2="100"
          y2="100"
          stroke="#444"
          strokeWidth="1"
          opacity="0.5"
        />

        <rect
          x="30"
          y="70"
          width="10"
          height="10"
          fill="none"
          stroke="#555"
          strokeWidth="1"
        />
        <rect
          x="80"
          y="70"
          width="10"
          height="10"
          fill="none"
          stroke="#555"
          strokeWidth="1"
        />
        <rect
          x="30"
          y="120"
          width="10"
          height="10"
          fill="none"
          stroke="#555"
          strokeWidth="1"
        />
        <rect
          x="80"
          y="120"
          width="10"
          height="10"
          fill="none"
          stroke="#555"
          strokeWidth="1"
        />

        <circle
          cx="60"
          cy="100"
          r="15"
          fill="none"
          stroke="#666"
          strokeWidth="2"
        />
        <path
          d="M 50 100 L 70 100 M 60 90 L 60 110"
          stroke="#666"
          strokeWidth="2"
        />
      </g>

      {/* Center content area */}
      <g>
        {/* Design manifesto text */}
        <text
          x={width / 2}
          y="280"
          fill="#777"
          fontSize="10"
          fontFamily="monospace"
          textAnchor="middle"
        >
          DESIGN WITHOUT REMORSE
        </text>

        {/* Keywords in boxes */}
        <g transform="translate(200, 300)">
          <rect
            x="0"
            y="0"
            width="70"
            height="18"
            fill="none"
            stroke="#555"
            strokeWidth="1"
            rx="2"
          />
          <text
            x="35"
            y="12"
            fill="#666"
            fontSize="9"
            fontFamily="monospace"
            textAnchor="middle"
          >
            SYMMETRIC
          </text>
        </g>
        <g transform="translate(280, 300)">
          <rect
            x="0"
            y="0"
            width="50"
            height="18"
            fill="none"
            stroke="#555"
            strokeWidth="1"
            rx="2"
          />
          <text
            x="25"
            y="12"
            fill="#666"
            fontSize="9"
            fontFamily="monospace"
            textAnchor="middle"
          >
            CHAOS
          </text>
        </g>
        <g transform="translate(340, 300)">
          <rect
            x="0"
            y="0"
            width="55"
            height="18"
            fill="none"
            stroke="#555"
            strokeWidth="1"
            rx="2"
          />
          <text
            x="27.5"
            y="12"
            fill="#666"
            fontSize="9"
            fontFamily="monospace"
            textAnchor="middle"
          >
            POETRY
          </text>
        </g>

        {/* Aesthetic label */}
        <g transform="translate(245, 330)">
          <rect
            x="0"
            y="0"
            width="110"
            height="18"
            fill="none"
            stroke="#555"
            strokeWidth="1"
            rx="2"
          />
          <text
            x="55"
            y="12"
            fill="#666"
            fontSize="9"
            fontFamily="monospace"
            textAnchor="middle"
          >
            AESTHETICS
          </text>
        </g>

        {/* Main statement */}
        <text
          x={width / 2}
          y="380"
          fill="#888"
          fontSize="13"
          fontFamily="monospace"
          textAnchor="middle"
          fontWeight="bold"
        >
          RUPTURE WAS NEVER ABOUT DESTRUCTION
        </text>

        {/* Philosophical text */}
        <g opacity="0.7">
          <text
            x={width / 2}
            y="410"
            fill="#666"
            fontSize="9"
            fontFamily="serif"
            textAnchor="middle"
            fontStyle="italic"
          >
            Postscriptum.
          </text>
          <text
            x={width / 2}
            y="425"
            fill="#666"
            fontSize="8"
            fontFamily="serif"
            textAnchor="middle"
            fontStyle="italic"
          >
            What it is, it is.
          </text>
          <text
            x={width / 2}
            y="437"
            fill="#666"
            fontSize="8"
            fontFamily="serif"
            textAnchor="middle"
            fontStyle="italic"
          >
            An accumulation of rituals.
          </text>
          <text
            x={width / 2}
            y="449"
            fill="#666"
            fontSize="8"
            fontFamily="serif"
            textAnchor="middle"
            fontStyle="italic"
          >
            A composition of scars.
          </text>
          <text
            x={width / 2}
            y="465"
            fill="#666"
            fontSize="8"
            fontFamily="serif"
            textAnchor="middle"
            fontStyle="italic"
          >
            Let the wreckage speak.
          </text>
        </g>

        {/* Center archway with figure silhouette */}
        <g transform="translate(270, 480)">
          <path
            d="M 0 0 Q 30 -40 60 0"
            fill="none"
            stroke="#555"
            strokeWidth="2"
          />
          <line x1="0" y1="0" x2="0" y2="80" stroke="#555" strokeWidth="2" />
          <line x1="60" y1="0" x2="60" y2="80" stroke="#555" strokeWidth="2" />
          <rect x="-2" y="78" width="64" height="4" fill="#555" />

          {/* Hooded figure */}
          <ellipse cx="30" cy="25" rx="8" ry="10" fill="#444" />
          <path d="M 22 35 L 30 75 L 38 35 Z" fill="#333" />
          <circle cx="30" cy="50" r="15" fill="#2a2a2a" opacity="0.8" />
        </g>

        {/* Main rupture text */}
        <text
          x={width / 2}
          y="610"
          fill="#888"
          fontSize="48"
          fontFamily="Arial Black, sans-serif"
          textAnchor="middle"
          fontWeight="900"
          letterSpacing="8"
        >
          RUPTURE
        </text>
      </g>

      {/* Bottom data sections */}
      <g transform="translate(0, 650)">
        {/* Left section */}
        <rect
          x="50"
          y="0"
          width="200"
          height="120"
          fill="#0a0a0a"
          fillOpacity="0.8"
          stroke="#444"
          strokeWidth="1"
        />
        <text x="60" y="20" fill="#555" fontSize="9" fontFamily="monospace">
          [RUPTURE1]
        </text>
        <text x="60" y="40" fill="#666" fontSize="8" fontFamily="monospace">
          EVERY COMPOSITION IS A RITUAL
        </text>
        <text x="60" y="55" fill="#666" fontSize="8" fontFamily="monospace">
          BREAK ORDER. REPEAT.
        </text>

        {/* Mini dashboard */}
        <g transform="translate(60, 65)">
          <rect
            x="0"
            y="0"
            width="70"
            height="40"
            fill="none"
            stroke="#444"
            strokeWidth="0.5"
          />
          <line
            x1="35"
            y1="0"
            x2="35"
            y2="40"
            stroke="#444"
            strokeWidth="0.5"
          />
          <line
            x1="0"
            y1="20"
            x2="70"
            y2="20"
            stroke="#444"
            strokeWidth="0.5"
          />

          <text
            x="17.5"
            y="13"
            fill="#555"
            fontSize="7"
            fontFamily="monospace"
            textAnchor="middle"
          >
            BALANCE
          </text>
          <text
            x="52.5"
            y="13"
            fill="#555"
            fontSize="7"
            fontFamily="monospace"
            textAnchor="middle"
          >
            POISED
          </text>
          <text
            x="17.5"
            y="33"
            fill="#555"
            fontSize="7"
            fontFamily="monospace"
            textAnchor="middle"
          >
            CROOKED
          </text>
          <text
            x="52.5"
            y="33"
            fill="#555"
            fontSize="7"
            fontFamily="monospace"
            textAnchor="middle"
          >
            OPEN
          </text>

          <circle cx="17.5" cy="15" r="2" fill="#666" />
          <circle cx="52.5" cy="15" r="2" fill="#666" />
          <circle cx="17.5" cy="35" r="2" fill="#666" />
        </g>

        {/* Symbol */}
        <g transform="translate(150, 70)">
          <circle
            cx="0"
            cy="0"
            r="20"
            fill="none"
            stroke="#555"
            strokeWidth="1"
          />
          <path
            d="M -10 -10 L 10 10 M 10 -10 L -10 10"
            stroke="#555"
            strokeWidth="1.5"
          />
          <circle cx="0" cy="0" r="5" fill="#555" />
        </g>

        {/* Right section */}
        <rect
          x="350"
          y="0"
          width="200"
          height="120"
          fill="#0a0a0a"
          fillOpacity="0.8"
          stroke="#444"
          strokeWidth="1"
        />
        <text x="360" y="20" fill="#555" fontSize="9" fontFamily="monospace">
          [RUPTURE1]
        </text>
        <text x="360" y="40" fill="#666" fontSize="8" fontFamily="monospace">
          EVERY COMPOSITION IS A RITUAL
        </text>
        <text x="360" y="55" fill="#666" fontSize="8" fontFamily="monospace">
          BREAK ORDER. REPEAT.
        </text>

        <g transform="translate(360, 65)">
          <rect
            x="0"
            y="0"
            width="70"
            height="40"
            fill="none"
            stroke="#444"
            strokeWidth="0.5"
          />
          <line
            x1="35"
            y1="0"
            x2="35"
            y2="40"
            stroke="#444"
            strokeWidth="0.5"
          />
          <line
            x1="0"
            y1="20"
            x2="70"
            y2="20"
            stroke="#444"
            strokeWidth="0.5"
          />

          <text
            x="17.5"
            y="13"
            fill="#555"
            fontSize="7"
            fontFamily="monospace"
            textAnchor="middle"
          >
            BALANCE
          </text>
          <text
            x="52.5"
            y="13"
            fill="#555"
            fontSize="7"
            fontFamily="monospace"
            textAnchor="middle"
          >
            POISED
          </text>
          <text
            x="17.5"
            y="33"
            fill="#555"
            fontSize="7"
            fontFamily="monospace"
            textAnchor="middle"
          >
            CROOKED
          </text>
          <text
            x="52.5"
            y="33"
            fill="#555"
            fontSize="7"
            fontFamily="monospace"
            textAnchor="middle"
          >
            CHAOS
          </text>

          <circle cx="17.5" cy="15" r="2" fill="#666" />
          <circle cx="52.5" cy="35" r="2" fill="#666" />
        </g>

        <g transform="translate(450, 70)">
          <circle
            cx="0"
            cy="0"
            r="20"
            fill="none"
            stroke="#555"
            strokeWidth="1"
          />
          <path
            d="M -10 -10 L 10 10 M 10 -10 L -10 10"
            stroke="#555"
            strokeWidth="1.5"
          />
          <circle cx="0" cy="0" r="5" fill="#555" />
        </g>
      </g>

      {/* Bottom pink bar with smiley faces */}
      <g transform={`translate(0, ${height - 60})`}>
        <rect
          x="0"
          y="0"
          width={width}
          height="60"
          fill="url(#pinkGrad)"
          opacity="0.9"
        />
        <rect x="0" y="0" width={width} height="3" fill="#ff0066" />

        {/* Distorted text */}
        <text
          x="50"
          y="25"
          fill="#0a0a0a"
          fontSize="10"
          fontFamily="monospace"
          fontWeight="bold"
          opacity="0.7"
        >
          DESIGN WITHOUT REMORSE
        </text>

        {/* Arrows */}
        <g transform="translate(280, 20)">
          <path d="M 0 10 L 0 0 L 5 5 Z" fill="#1a1a1a" opacity="0.6" />
          <path d="M 15 10 L 15 0 L 20 5 Z" fill="#1a1a1a" opacity="0.6" />
          <path d="M 30 10 L 30 0 L 35 5 Z" fill="#1a1a1a" opacity="0.6" />
        </g>

        {/* Smiley faces */}
        <g transform="translate(500, 20)">
          <circle
            cx="0"
            cy="0"
            r="15"
            fill="none"
            stroke="#1a1a1a"
            strokeWidth="2"
          />
          <circle cx="-5" cy="-3" r="2" fill="#1a1a1a" />
          <circle cx="5" cy="-3" r="2" fill="#1a1a1a" />
          <path
            d="M -6 5 Q 0 10 6 5"
            fill="none"
            stroke="#1a1a1a"
            strokeWidth="2"
          />

          <circle
            cx="40"
            cy="0"
            r="15"
            fill="none"
            stroke="#1a1a1a"
            strokeWidth="2"
          />
          <circle cx="35" cy="-3" r="2" fill="#1a1a1a" />
          <circle cx="45" cy="-3" r="2" fill="#1a1a1a" />
          <path
            d="M 34 5 Q 40 10 46 5"
            fill="none"
            stroke="#1a1a1a"
            strokeWidth="2"
          />
        </g>

        {/* More distorted text */}
        <text
          x="50"
          y="50"
          fill="#1a1a1a"
          fontSize="8"
          fontFamily="monospace"
          opacity="0.5"
          letterSpacing="3"
        >
          GRAPHIC ALCHEMY
        </text>
      </g>

      {/* Dotted patterns on sides */}
      <g opacity="0.4">
        {Array.from({ length: 20 }).map((_, i) => (
          <g key={`left-dots-${i}`}>
            <circle cx="30" cy={100 + i * 35} r="1.5" fill="#555" />
            <circle cx="25" cy={110 + i * 35} r="1" fill="#444" />
            <circle cx="35" cy={115 + i * 35} r="1" fill="#444" />
          </g>
        ))}
        {Array.from({ length: 20 }).map((_, i) => (
          <g key={`right-dots-${i}`}>
            <circle cx={width - 30} cy={100 + i * 35} r="1.5" fill="#555" />
            <circle cx={width - 25} cy={110 + i * 35} r="1" fill="#444" />
            <circle cx={width - 35} cy={115 + i * 35} r="1" fill="#444" />
          </g>
        ))}
      </g>

      {/* Scanning line effect */}
      <line
        x1="0"
        y1={scanY}
        x2={width}
        y2={scanY}
        stroke="#666"
        strokeWidth="1"
        opacity="0.1"
      >
        <animate
          attributeName="opacity"
          values="0.05;0.2;0.05"
          dur="0.3s"
          repeatCount="indefinite"
        />
      </line>

      {/* Random glitch bars */}
      {Array.from({ length: 8 }).map((_, i) => (
        <rect
          key={`bar-${i}`}
          x={Math.random() * width}
          y={Math.random() * height}
          width={10 + Math.random() * 50}
          height="1"
          fill="#666"
          opacity={Math.random() * 0.2}
        >
          <animate
            attributeName="opacity"
            values="0;0.3;0"
            dur={`${0.5 + Math.random()}s`}
            repeatCount="indefinite"
          />
        </rect>
      ))}

      {/* Corner frame indicators */}
      {[
        [20, 20],
        [width - 20, 20],
        [width - 20, height - 20],
        [20, height - 20],
      ].map(([x, y], i) => {
        const fx = x < width / 2 ? 1 : -1
        const fy = y < height / 2 ? 1 : -1
        return (
          <g key={`frame-${i}`} opacity="0.5">
            <circle cx={x} cy={y} r="3" fill="#555" />
            <line
              x1={x}
              y1={y}
              x2={x + 15 * fx}
              y2={y}
              stroke="#444"
              strokeWidth="0.5"
            />
            <line
              x1={x}
              y1={y}
              x2={x}
              y2={y + 15 * fy}
              stroke="#444"
              strokeWidth="0.5"
            />
          </g>
        )
      })}
    </svg>
  )
}

export { HudGlitchTypography }
