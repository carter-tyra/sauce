"use client"

import * as React from "react"
import { ChevronUp, ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"

export interface HudTimePickerProps {
  value?: string
  onValueChange?: (time: string) => void
  format?: "12" | "24"
  disabled?: boolean
  className?: string
}

const HudTimePicker = React.forwardRef<HTMLDivElement, HudTimePickerProps>(
  ({ value = "00:00", onValueChange, format = "24", disabled, className }, ref) => {
    const [hours, minutes] = value.split(":").map(Number)
    const [period, setPeriod] = React.useState<"AM" | "PM">(hours >= 12 ? "PM" : "AM")

    const displayHours = format === "12" ? hours % 12 || 12 : hours

    const updateTime = (newHours: number, newMinutes: number) => {
      const formattedHours = String(newHours).padStart(2, "0")
      const formattedMinutes = String(newMinutes).padStart(2, "0")
      onValueChange?.(`${formattedHours}:${formattedMinutes}`)
    }

    const incrementHours = () => {
      if (disabled) return
      const maxHours = format === "12" ? 12 : 23
      const newHours = hours >= maxHours ? 0 : hours + 1
      updateTime(newHours, minutes)
    }

    const decrementHours = () => {
      if (disabled) return
      const maxHours = format === "12" ? 12 : 23
      const newHours = hours <= 0 ? maxHours : hours - 1
      updateTime(newHours, minutes)
    }

    const incrementMinutes = () => {
      if (disabled) return
      const newMinutes = minutes >= 59 ? 0 : minutes + 1
      updateTime(hours, newMinutes)
    }

    const decrementMinutes = () => {
      if (disabled) return
      const newMinutes = minutes <= 0 ? 59 : minutes - 1
      updateTime(hours, newMinutes)
    }

    const togglePeriod = () => {
      if (disabled || format === "24") return
      const newPeriod = period === "AM" ? "PM" : "AM"
      setPeriod(newPeriod)
      const newHours = period === "AM" ? hours + 12 : hours - 12
      updateTime(newHours, minutes)
    }

    return (
      <div ref={ref} className={cn("inline-flex items-center gap-2 font-mono", className)}>
        {/* Hours */}
        <div className="flex flex-col items-center gap-1">
          <button
            onClick={incrementHours}
            disabled={disabled}
            className="p-1 text-white/60 hover:text-white transition-colors disabled:opacity-50"
          >
            <ChevronUp className="w-4 h-4" />
          </button>
          <div className="w-12 h-12 flex items-center justify-center bg-black/50 border-2 border-white/20 text-white font-bold">
            {String(displayHours).padStart(2, "0")}
          </div>
          <button
            onClick={decrementHours}
            disabled={disabled}
            className="p-1 text-white/60 hover:text-white transition-colors disabled:opacity-50"
          >
            <ChevronDown className="w-4 h-4" />
          </button>
        </div>

        <div className="text-2xl text-white/60 font-bold">:</div>

        {/* Minutes */}
        <div className="flex flex-col items-center gap-1">
          <button
            onClick={incrementMinutes}
            disabled={disabled}
            className="p-1 text-white/60 hover:text-white transition-colors disabled:opacity-50"
          >
            <ChevronUp className="w-4 h-4" />
          </button>
          <div className="w-12 h-12 flex items-center justify-center bg-black/50 border-2 border-white/20 text-white font-bold">
            {String(minutes).padStart(2, "0")}
          </div>
          <button
            onClick={decrementMinutes}
            disabled={disabled}
            className="p-1 text-white/60 hover:text-white transition-colors disabled:opacity-50"
          >
            <ChevronDown className="w-4 h-4" />
          </button>
        </div>

        {/* AM/PM */}
        {format === "12" && (
          <div className="flex flex-col items-center gap-1">
            <div className="h-6" />
            <button
              onClick={togglePeriod}
              disabled={disabled}
              className="w-12 h-12 flex items-center justify-center bg-black/50 border-2 border-white/20 text-white font-bold hover:bg-white/5 transition-colors disabled:opacity-50"
            >
              {period}
            </button>
            <div className="h-6" />
          </div>
        )}
      </div>
    )
  },
)
HudTimePicker.displayName = "HudTimePicker"

export { HudTimePicker }
