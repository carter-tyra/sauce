"use client"

import * as React from "react"
import { format } from "date-fns"
import { CalendarIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { HudButton } from "@/registry/sauce/ui/hud-button"
import { HudCalendar } from "@/registry/sauce/ui/hud-calendar"
import {
  HudPopover,
  HudPopoverContent,
  HudPopoverTrigger,
} from "@/registry/sauce/ui/hud-popover"

export default function DatePickerDemo() {
  const [date, setDate] = React.useState<Date>()

  return (
    <HudPopover>
      <HudPopoverTrigger asChild>
        <HudButton
          variant={"outline"}
          className={cn(
            "w-[240px] justify-start text-left font-normal",
            !date && "text-muted-foreground"
          )}
        >
          <CalendarIcon />
          {date ? format(date, "PPP") : <span>Pick a date</span>}
        </HudButton>
      </HudPopoverTrigger>
      <HudPopoverContent className="w-auto p-0" align="start">
        <HudCalendar
          mode="single"
          selected={date}
          onSelect={setDate}
          initialFocus
        />
      </HudPopoverContent>
    </HudPopover>
  )
}
