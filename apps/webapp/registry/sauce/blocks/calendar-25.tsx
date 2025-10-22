"use client"

import * as React from "react"
import { ChevronDownIcon } from "lucide-react"

import { HudButton } from "@/registry/sauce/ui/hud-button"
import { HudCalendar } from "@/registry/sauce/ui/hud-calendar"
import { HudInput } from "@/registry/sauce/ui/hud-input"
import { HudLabel } from "@/registry/sauce/ui/hud-label"
import {
  HudPopover,
  HudPopoverContent,
  HudPopoverTrigger,
} from "@/registry/sauce/ui/hud-popover"

export default function Calendar25() {
  const [open, setOpen] = React.useState(false)
  const [date, setDate] = React.useState<Date | undefined>(undefined)

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3">
        <HudLabel
          htmlFor="date"
          className="text-foreground-secondary px-1 font-mono text-xs tracking-[-0.03em]"
        >
          Date
        </HudLabel>
        <HudPopover open={open} onOpenChange={setOpen}>
          <HudPopoverTrigger asChild>
            <HudButton
              variant="outline"
              id="date"
              className="text-foreground-secondary w-full justify-between font-mono text-xs font-normal tracking-[-0.03em]"
            >
              {date ? date.toLocaleDateString() : "Select date"}
              <ChevronDownIcon className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]" />
            </HudButton>
          </HudPopoverTrigger>
          <HudPopoverContent
            className="w-auto overflow-hidden p-0"
            align="start"
          >
            <HudCalendar
              mode="single"
              selected={date}
              captionLayout="dropdown"
              onSelect={(date) => {
                setDate(date)
                setOpen(false)
              }}
              className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
            />
          </HudPopoverContent>
        </HudPopover>
      </div>
      <div className="flex gap-4">
        <div className="flex flex-col gap-3">
          <HudLabel
            htmlFor="time-from"
            className="text-foreground-secondary px-1 font-mono text-xs tracking-[-0.03em]"
          >
            From
          </HudLabel>
          <HudInput
            type="time"
            id="time-from"
            step="1"
            defaultValue="10:30:00"
            className="bg-background text-foreground-secondary appearance-none font-mono text-xs tracking-[-0.03em] [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-calendar-picker-indicator]:appearance-none"
          />
        </div>
        <div className="flex flex-col gap-3">
          <HudLabel
            htmlFor="time-to"
            className="text-foreground-secondary px-1 font-mono text-xs tracking-[-0.03em]"
          >
            To
          </HudLabel>
          <HudInput
            type="time"
            id="time-to"
            step="1"
            defaultValue="12:30:00"
            className="bg-background text-foreground-secondary appearance-none font-mono text-xs tracking-[-0.03em] [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-calendar-picker-indicator]:appearance-none"
          />
        </div>
      </div>
    </div>
  )
}
