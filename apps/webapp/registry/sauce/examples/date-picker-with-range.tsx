"use client"

import * as React from "react"
import { addDays, format } from "date-fns"
import { CalendarIcon } from "lucide-react"
import { DateRange } from "react-day-picker"

import { cn } from "@/lib/utils"
import { HudButton } from "@/registry/sauce/ui/hud-button"
import { HudCalendar } from "@/registry/sauce/ui/hud-calendar"
import {
  HudPopover,
  HudPopoverContent,
  HudPopoverTrigger,
} from "@/registry/sauce/ui/hud-popover"

export default function DatePickerWithRange({
  className,
}: React.HTMLAttributes<HTMLDivElement>) {
  const [date, setDate] = React.useState<DateRange | undefined>({
    from: new Date(2022, 0, 20),
    to: addDays(new Date(2022, 0, 20), 20),
  })

  return (
    <div className={cn("grid gap-2", className)}>
      <HudPopover>
        <HudPopoverTrigger asChild>
          <HudButton
            id="date"
            variant={"outline"}
            className={cn(
              "border-border bg-accent w-[300px] justify-start border text-left font-mono text-xs font-normal uppercase",
              !date && "text-foreground-secondary"
            )}
          >
            <CalendarIcon className="text-foreground-secondary" />
            {date?.from ? (
              date.to ? (
                <>
                  {format(date.from, "LLL dd, y")} -{" "}
                  {format(date.to, "LLL dd, y")}
                </>
              ) : (
                format(date.from, "LLL dd, y")
              )
            ) : (
              <span className="text-foreground-secondary font-mono text-xs font-normal">
                Pick a date
              </span>
            )}
          </HudButton>
        </HudPopoverTrigger>
        <HudPopoverContent
          className="border-border w-auto rounded-none border p-0"
          align="start"
        >
          <HudCalendar
            autoFocus
            mode="range"
            defaultMonth={date?.from}
            selected={date}
            onSelect={setDate}
            numberOfMonths={2}
            className="text-foreground-secondary font-mono text-xs"
          />
        </HudPopoverContent>
      </HudPopover>
    </div>
  )
}
