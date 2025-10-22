"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

interface HudWaveformProps extends React.HTMLAttributes<HTMLDivElement> {
  data?: number[]
  height?: number
  animated?: boolean
  color?: string
  bars?: number
}

const fract = (value: number) => value - Math.floor(value)

const HudWaveform = React.forwardRef<HTMLDivElement, HudWaveformProps>(
  (
    {
      className,
      data,
      height = 100,
      animated = true,
      color = "currentColor",
      bars = 50,
      ...props
    },
    ref
  ) => {
    const generateValue = React.useCallback(
      (index: number) => {
        const seed = (index + 1) * 12.9898 + bars * 78.233
        const raw = Math.sin(seed) * 43758.5453
        return fract(Math.abs(raw))
      },
      [bars]
    )

    const initialData = React.useMemo(() => {
      if (data) return data
      return Array.from({ length: bars }, (_, index) => generateValue(index))
    }, [data, bars, generateValue])

    const [waveData, setWaveData] = React.useState<number[]>(initialData)
    const stepRef = React.useRef(initialData.length)

    React.useEffect(() => {
      if (data) {
        setWaveData(data)
        return
      }
      setWaveData(
        Array.from({ length: bars }, (_, index) => generateValue(index))
      )
      stepRef.current = bars
    }, [data, bars, generateValue])

    React.useEffect(() => {
      if (!animated || data) return

      const interval = setInterval(() => {
        const nextValue = generateValue(stepRef.current)
        stepRef.current += 1
        setWaveData((prev) => {
          const trimmed = prev.slice(-Math.max(bars - 1, 0))
          return [...trimmed, nextValue]
        })
      }, 100)

      return () => clearInterval(interval)
    }, [animated, data, bars, generateValue])

    const displayData = data || waveData

    return (
      <div
        ref={ref}
        className={cn(
          "hud-waveform relative flex items-end justify-between gap-[2px]",
          className
        )}
        style={
          { "--hud-waveform-height": `${height}px` } as React.CSSProperties
        }
        {...props}
      >
        {displayData.map((value, i) => {
          const clamped = Math.max(0, Math.min(1, value))
          const heightValue = (clamped * height).toFixed(4)
          const opacityValue = (0.3 + clamped * 0.7).toFixed(4)

          return (
            <div
              key={i}
              className="bg-foreground flex-1 transition-all duration-100"
              style={{
                height: `${heightValue}px`,
                opacity: parseFloat(opacityValue),
              }}
            />
          )
        })}
      </div>
    )
  }
)
HudWaveform.displayName = "HudWaveform"

export { HudWaveform }
