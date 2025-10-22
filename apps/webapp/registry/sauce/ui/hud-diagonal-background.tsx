import * as React from "react"

export interface HudDiagonalBackgroundProps {
  width: number
  height: number
  color: string
  opacity: number
  angle: number
  frequency: number
  spacing: number
  offset: number
  speed: number
  direction: "top-left" | "top-right" | "bottom-left" | "bottom-right"
}

const HudDiagonalBackground: React.FC<HudDiagonalBackgroundProps> = ({
  width,
  height,
  color,
  opacity,
  angle,
  frequency,
  spacing,
  offset,
  speed,
  direction,
  ...props
}) => {
  return (
    <div
      style={{
        backgroundImage: `repeating-linear-gradient(-45deg, transparent, transparent ${spacing}px, ${color} ${frequency}px, ${color} ${frequency + spacing}px)`,
        opacity: opacity,
        transform: `rotate(${angle}deg)`,
      }}
      {...props}
    ></div>
  )
}

export { HudDiagonalBackground }
