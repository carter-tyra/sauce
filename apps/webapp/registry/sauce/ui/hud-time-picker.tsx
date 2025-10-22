"use client"

import * as React from "react"
import { ChevronDown, ChevronUp } from "lucide-react"

import { cn } from "@/lib/utils"

import { HudButton } from "./hud-button"

export interface HudTimePickerProps {
  value?: string
  onValueChange?: (time: string) => void
  format?: "12" | "24"
  disabled?: boolean
  className?: string
}

const HudTimePicker = React.forwardRef<HTMLDivElement, HudTimePickerProps>(
  (
    { value = "00:00", onValueChange, format = "24", disabled, className },
    ref
  ) => {
    const [hours, minutes] = value.split(":").map(Number)
    const [period, setPeriod] = React.useState<"AM" | "PM">(
      hours >= 12 ? "PM" : "AM"
    )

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
      <div
        ref={ref}
        className={cn("inline-flex items-center gap-2 font-mono", className)}
      >
        {/* Hours */}
        <div className="flex flex-col items-center gap-1">
          <HudButton
            variant="ghost"
            onClick={incrementHours}
            disabled={disabled}
            className="p-1 transition-colors hover:text-white disabled:opacity-50"
          >
            <ChevronUp className="size-4" />
          </HudButton>
          <div className="border-border bg-background text-foreground flex size-12 items-center justify-center border-2 font-bold">
            {String(displayHours).padStart(2, "0")}
          </div>
          <HudButton
            variant="ghost"
            onClick={decrementHours}
            disabled={disabled}
            className="p-1 transition-colors hover:text-white disabled:opacity-50"
          >
            <ChevronDown className="size-4" />
          </HudButton>
        </div>

        <div className="text-foreground font-bold">:</div>

        {/* Minutes */}
        <div className="flex flex-col items-center gap-1">
          <HudButton
            variant="ghost"
            onClick={incrementMinutes}
            disabled={disabled}
            className="p-1 transition-colors hover:text-white disabled:opacity-50"
          >
            <ChevronUp className="size-4" />
          </HudButton>
          <div className="border-border bg-background text-foreground flex size-12 items-center justify-center border-2 font-bold">
            {String(minutes).padStart(2, "0")}
          </div>
          <HudButton
            variant="ghost"
            onClick={decrementMinutes}
            disabled={disabled}
            className="p-1 transition-colors hover:text-white disabled:opacity-50"
          >
            <ChevronDown className="size-4" />
          </HudButton>
        </div>

        {/* AM/PM */}
        {format === "12" && (
          <div className="flex flex-col items-center gap-1">
            <div className="size-6" />
            <HudButton
              variant="ghost"
              onClick={togglePeriod}
              disabled={disabled}
              className="border-border bg-background text-foreground flex size-12 items-center justify-center border-2 font-bold transition-colors hover:bg-white/5 disabled:opacity-50"
            >
              {period}
            </HudButton>
            <div className="size-6" />
          </div>
        )}
      </div>
    )
  }
)
HudTimePicker.displayName = "HudTimePicker"

export { HudTimePicker }
