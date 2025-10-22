"use client"

import * as React from "react"
import { CalendarIcon } from "lucide-react"

import { HudButton } from "@/registry/sauce/ui/hud-button"
import { HudCalendar } from "@/registry/sauce/ui/hud-calendar"
import { HudInput } from "@/registry/sauce/ui/hud-input"
import { HudLabel } from "@/registry/sauce/ui/hud-label"
import {
  HudPopover,
  HudPopoverContent,
  HudPopoverTrigger,
} from "@/registry/sauce/ui/hud-popover"

function formatDate(date: Date | undefined) {
  if (!date) {
    return ""
  }

  return date.toLocaleDateString("en-US", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  })
}

function isValidDate(date: Date | undefined) {
  if (!date) {
    return false
  }
  return !isNaN(date.getTime())
}

export default function Calendar28() {
  const [open, setOpen] = React.useState(false)
  const [date, setDate] = React.useState<Date | undefined>(
    new Date("2025-06-01")
  )
  const [month, setMonth] = React.useState<Date | undefined>(date)
  const [value, setValue] = React.useState(formatDate(date))

  return (
    <div className="flex flex-col gap-3">
      <HudLabel
        htmlFor="date"
        className="text-foreground-secondary px-1 font-mono text-xs tracking-[-0.03em]"
      >
        Subscription Date
      </HudLabel>
      <div className="relative flex gap-2">
        <HudInput
          id="date"
          value={value}
          placeholder="June 01, 2025"
          className="bg-background text-foreground-secondary pr-10 font-mono text-xs tracking-[-0.03em]"
          onChange={(e) => {
            const date = new Date(e.target.value)
            setValue(e.target.value)
            if (isValidDate(date)) {
              setDate(date)
              setMonth(date)
            }
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault()
              setOpen(true)
            }
          }}
        />
        <HudPopover open={open} onOpenChange={setOpen}>
          <HudPopoverTrigger asChild>
            <HudButton
              id="date-picker"
              variant="ghost"
              className="text-foreground-secondary absolute top-1/2 right-2 size-6 -translate-y-1/2 font-mono text-xs tracking-[-0.03em]"
            >
              <CalendarIcon className="text-foreground-secondary size-3.5 font-mono text-xs tracking-[-0.03em]" />
              <span className="sr-only">Select date</span>
            </HudButton>
          </HudPopoverTrigger>
          <HudPopoverContent
            className="text-foreground-secondary w-auto overflow-hidden p-0 font-mono text-xs tracking-[-0.03em]"
            align="end"
            alignOffset={-8}
            sideOffset={10}
          >
            <HudCalendar
              mode="single"
              selected={date}
              captionLayout="dropdown"
              month={month}
              onMonthChange={setMonth}
              onSelect={(date) => {
                setDate(date)
                setValue(formatDate(date))
                setOpen(false)
              }}
              className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
            />
          </HudPopoverContent>
        </HudPopover>
      </div>
    </div>
  )
}
