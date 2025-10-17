"use client"

import * as React from "react"
import { addDays, format } from "date-fns"
import { CalendarIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { HudButton } from "@/registry/sauce/ui/hud-button"
import { HudCalendar } from "@/registry/sauce/ui/hud-calendar"
import {
  HudPopover,
  HudPopoverContent,
  HudPopoverTrigger,
} from "@/registry/sauce/ui/hud-popover"
import {
  HudSelect,
  HudSelectContent,
  HudSelectItem,
  HudSelectTrigger,
  HudSelectValue,
} from "@/registry/sauce/ui/hud-select"

export default function DatePickerWithPresets() {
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
      <HudPopoverContent
        align="start"
        className="flex w-auto flex-col space-y-2 p-2"
      >
        <HudSelect
          onValueChange={(value) =>
            setDate(addDays(new Date(), parseInt(value)))
          }
        >
          <HudSelectTrigger>
            <HudSelectValue placeholder="HudSelect" />
          </HudSelectTrigger>
          <HudSelectContent position="popper">
            <HudSelectItem value="0">Today</HudSelectItem>
            <HudSelectItem value="1">Tomorrow</HudSelectItem>
            <HudSelectItem value="3">In 3 days</HudSelectItem>
            <HudSelectItem value="7">In a week</HudSelectItem>
          </HudSelectContent>
        </HudSelect>
        <div className="rounded-md border">
          <HudCalendar mode="single" selected={date} onSelect={setDate} />
        </div>
      </HudPopoverContent>
    </HudPopover>
  )
}
