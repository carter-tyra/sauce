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

export default function Calendar24() {
  const [open, setOpen] = React.useState(false)
  const [date, setDate] = React.useState<Date | undefined>(undefined)

  return (
    <div className="flex gap-4">
      <div className="flex flex-col gap-3">
        <HudLabel htmlFor="date-picker" className="px-1">
          Date
        </HudLabel>
        <HudPopover open={open} onOpenChange={setOpen}>
          <HudPopoverTrigger asChild>
            <HudButton
              variant="outline"
              id="date-picker"
              className="w-32 justify-between font-normal"
            >
              {date ? date.toLocaleDateString() : "Select date"}
              <ChevronDownIcon />
            </HudButton>
          </HudPopoverTrigger>
          <HudPopoverContent className="w-auto overflow-hidden p-0" align="start">
            <HudCalendar
              mode="single"
              selected={date}
              captionLayout="dropdown"
              onSelect={(date) => {
                setDate(date)
                setOpen(false)
              }}
            />
          </HudPopoverContent>
        </HudPopover>
      </div>
      <div className="flex flex-col gap-3">
        <HudLabel htmlFor="time-picker" className="px-1">
          Time
        </HudLabel>
        <HudInput
          type="time"
          id="time-picker"
          step="1"
          defaultValue="10:30:00"
          className="bg-background appearance-none [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-calendar-picker-indicator]:appearance-none"
        />
      </div>
    </div>
  )
}
