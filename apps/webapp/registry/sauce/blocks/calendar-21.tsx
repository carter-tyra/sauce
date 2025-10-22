"use client"

import * as React from "react"
import { DateRange } from "react-day-picker"

import {
  HudCalendar,
  HudCalendarDayButton,
} from "@/registry/sauce/ui/hud-calendar"

export default function Calendar21() {
  const [range, setRange] = React.useState<DateRange | undefined>({
    from: new Date(2025, 5, 12),
    to: new Date(2025, 5, 17),
  })

  return (
    <HudCalendar
      mode="range"
      defaultMonth={range?.from}
      selected={range}
      onSelect={setRange}
      numberOfMonths={1}
      captionLayout="dropdown"
      className="text-foreground-secondary rounded-none border font-mono text-xs tracking-[-0.03em] shadow-sm [--cell-size:--spacing(11)] md:[--cell-size:--spacing(13)]"
      formatters={{
        formatMonthDropdown: (date) => {
          return date.toLocaleString("default", { month: "long" })
        },
      }}
      components={{
        DayButton: ({ children, modifiers, day, ...props }) => {
          const isWeekend = day.date.getDay() === 0 || day.date.getDay() === 6

          return (
            <HudCalendarDayButton day={day} modifiers={modifiers} {...props}>
              {children}
              {!modifiers.outside && (
                <span className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                  {isWeekend ? "$220" : "$100"}
                </span>
              )}
            </HudCalendarDayButton>
          )
        },
      }}
    />
  )
}
