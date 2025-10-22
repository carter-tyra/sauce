import * as React from "react"

export interface HudAsciiBackgroundProps
  extends React.HTMLAttributes<HTMLCanvasElement> {
  width: number
  height: number
  role: string
}

const HudAsciiBackground: React.FC<HudAsciiBackgroundProps> = ({
  width,
  height,
  role,
  ...props
}) => {
  return (
    <canvas
      width={width}
      height={height}
      style={{ width: `${width}px`, height: `${height}px` }}
      aria-label={role}
      role="img"
      {...props}
    ></canvas>
  )
}

export { HudAsciiBackground }
