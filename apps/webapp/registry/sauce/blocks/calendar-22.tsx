"use client"

import * as React from "react"
import { ChevronDownIcon } from "lucide-react"

import { HudButton } from "@/registry/sauce/ui/hud-button"
import { HudCalendar } from "@/registry/sauce/ui/hud-calendar"
import { HudLabel } from "@/registry/sauce/ui/hud-label"
import {
  HudPopover,
  HudPopoverContent,
  HudPopoverTrigger,
} from "@/registry/sauce/ui/hud-popover"

export default function Calendar22() {
  const [open, setOpen] = React.useState(false)
  const [date, setDate] = React.useState<Date | undefined>(undefined)

  return (
    <div className="flex flex-col gap-3">
      <HudLabel htmlFor="date" className="px-1">
        Date of birth
      </HudLabel>
      <HudPopover open={open} onOpenChange={setOpen}>
        <HudPopoverTrigger asChild>
          <HudButton
            variant="outline"
            id="date"
            className="w-48 justify-between font-normal"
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
  )
}
