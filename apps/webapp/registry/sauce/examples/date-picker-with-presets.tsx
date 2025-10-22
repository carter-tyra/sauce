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
            "border-border bg-accent w-[240px] justify-start border text-left font-mono text-xs font-normal uppercase",
            !date && "text-foreground-secondary"
          )}
        >
          <CalendarIcon className="text-foreground-secondary" />
          {date ? (
            format(date, "PPP")
          ) : (
            <span className="text-foreground-secondary font-mono text-xs font-normal">
              Pick a date
            </span>
          )}
        </HudButton>
      </HudPopoverTrigger>
      <HudPopoverContent
        align="start"
        className="flex w-auto flex-col space-y-2 rounded-none p-2"
      >
        <HudSelect
          onValueChange={(value) =>
            setDate(addDays(new Date(), parseInt(value)))
          }
        >
          <HudSelectTrigger className="text-foreground-secondary border-border bg-accent border font-mono text-xs uppercase">
            <HudSelectValue placeholder="HudSelect" />
          </HudSelectTrigger>
          <HudSelectContent position="popper">
            <HudSelectItem
              value="0"
              className="text-foreground-secondary font-mono text-xs uppercase"
            >
              Today
            </HudSelectItem>
            <HudSelectItem
              value="1"
              className="text-foreground-secondary font-mono text-xs uppercase"
            >
              Tomorrow
            </HudSelectItem>
            <HudSelectItem
              value="3"
              className="text-foreground-secondary font-mono text-xs uppercase"
            >
              In 3 days
            </HudSelectItem>
            <HudSelectItem
              value="7"
              className="text-foreground-secondary font-mono text-xs uppercase"
            >
              In a week
            </HudSelectItem>
          </HudSelectContent>
        </HudSelect>
        <div className="rounded-none border">
          <HudCalendar mode="single" selected={date} onSelect={setDate} />
        </div>
      </HudPopoverContent>
    </HudPopover>
  )
}
