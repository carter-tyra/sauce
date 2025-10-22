"use client"

import * as React from "react"
import { Star } from "lucide-react"

import { cn } from "@/lib/utils"

export interface HudRatingProps {
  value?: number
  max?: number
  precision?: number
  readOnly?: boolean
  size?: "sm" | "md" | "lg"
  onValueChange?: (value: number) => void
  showValue?: boolean
  className?: string
}

export function HudRating({
  value = 0,
  max = 5,
  precision = 1,
  readOnly = false,
  size = "md",
  onValueChange,
  showValue = false,
  className,
}: HudRatingProps) {
  const [hoverValue, setHoverValue] = React.useState<number | null>(null)

  const sizeClasses = {
    sm: "h-4 w-4",
    md: "h-5 w-5",
    lg: "h-6 w-6",
  }

  const handleClick = (
    index: number,
    event: React.MouseEvent<HTMLButtonElement>
  ) => {
    if (readOnly) return

    const rect = event.currentTarget.getBoundingClientRect()
    const x = event.clientX - rect.left
    const percent = x / rect.width

    let newValue: number
    if (precision === 0.5) {
      newValue = percent > 0.5 ? index + 1 : index + 0.5
    } else {
      newValue = index + 1
    }

    onValueChange?.(newValue)
  }

  const handleMouseMove = (
    index: number,
    event: React.MouseEvent<HTMLButtonElement>
  ) => {
    if (readOnly) return

    const rect = event.currentTarget.getBoundingClientRect()
    const x = event.clientX - rect.left
    const percent = x / rect.width

    let newValue: number
    if (precision === 0.5) {
      newValue = percent > 0.5 ? index + 1 : index + 0.5
    } else {
      newValue = index + 1
    }

    setHoverValue(newValue)
  }

  const handleMouseLeave = () => {
    setHoverValue(null)
  }

  const displayValue = hoverValue ?? value

  const getStarFill = (index: number) => {
    const starValue = index + 1
    if (displayValue >= starValue) return "full"
    if (displayValue > index && displayValue < starValue) {
      const fillPercent = (displayValue - index) * 100
      return fillPercent
    }
    return "empty"
  }

  return (
    <div className={cn("flex items-center gap-1", className)}>
      <div className="flex items-center gap-0.5">
        {Array.from({ length: max }).map((_, index) => {
          const fill = getStarFill(index)
          return (
            <button
              key={index}
              type="button"
              onClick={(e) => handleClick(index, e)}
              onMouseMove={(e) => handleMouseMove(index, e)}
              onMouseLeave={handleMouseLeave}
              disabled={readOnly}
              className={cn(
                "relative transition-transform",
                !readOnly && "cursor-pointer hover:scale-110",
                readOnly && "cursor-default"
              )}
            >
              <Star
                className={cn(
                  sizeClasses[size],
                  "text-foreground/20",
                  "transition-colors"
                )}
              />
              {fill !== "empty" && (
                <div
                  className="absolute inset-0 overflow-hidden"
                  style={{
                    width: typeof fill === "number" ? `${fill}%` : "100%",
                  }}
                >
                  <Star
                    className={cn(
                      sizeClasses[size],
                      "fill-foreground text-foreground",
                      "transition-colors"
                    )}
                  />
                </div>
              )}
            </button>
          )
        })}
      </div>
      {showValue && (
        <span className="text-foreground/60 ml-2 font-mono text-sm">
          {displayValue.toFixed(precision === 0.5 ? 1 : 0)}
        </span>
      )}
    </div>
  )
}
