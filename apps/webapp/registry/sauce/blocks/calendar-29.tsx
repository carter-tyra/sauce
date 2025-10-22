"use client"

import * as React from "react"
import { parseDate } from "chrono-node"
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

export default function Calendar29() {
  const [open, setOpen] = React.useState(false)
  const [value, setValue] = React.useState("In 2 days")
  const [date, setDate] = React.useState<Date | undefined>(
    parseDate(value) || undefined
  )
  const [month, setMonth] = React.useState<Date | undefined>(date)

  return (
    <div className="flex flex-col gap-3">
      <HudLabel
        htmlFor="date"
        className="text-foreground-secondary px-1 font-mono text-xs tracking-[-0.03em]"
      >
        Schedule Date
      </HudLabel>
      <div className="relative flex gap-2">
        <HudInput
          id="date"
          value={value}
          placeholder="Tomorrow or next week"
          className="bg-background text-foreground-secondary pr-10 font-mono text-xs tracking-[-0.03em]"
          onChange={(e) => {
            setValue(e.target.value)
            const date = parseDate(e.target.value)
            if (date) {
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
      <div className="text-foreground-secondary px-1 font-mono text-xs tracking-[-0.03em]">
        Your post will be published on{" "}
        <span className="font-mono">{formatDate(date)}</span>.
      </div>
    </div>
  )
}
