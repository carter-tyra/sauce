"use client"

import * as React from "react"
import { addDays, format } from "date-fns"
import { CalendarIcon } from "lucide-react"
import { DateRange } from "react-day-picker"

import { cn } from "@/lib/utils"
import { useIsMobile } from "@/hooks/use-mobile"
import { HudButton } from "@/registry/sauce/ui/hud-button"
import { HudCalendar } from "@/registry/sauce/ui/hud-calendar"
import {
  HudDrawer,
  HudDrawerContent,
  HudDrawerDescription,
  HudDrawerHeader,
  HudDrawerTitle,
  HudDrawerTrigger,
} from "@/registry/sauce/ui/hud-drawer"
import {
  HudPopover,
  HudPopoverContent,
  HudPopoverTrigger,
} from "@/registry/sauce/ui/hud-popover"

export function DatePickerDemo() {
  return (
    <div className="flex flex-col items-start gap-4 md:flex-row">
      <DatePickerSimple />
      <DataPickerWithDropdowns />
      <DatePickerWithRange />
    </div>
  )
}

function DatePickerSimple() {
  const [date, setDate] = React.useState<Date>()

  return (
    <HudPopover>
      <HudPopoverTrigger asChild>
        <HudButton
          variant={"outline"}
          className={cn(
            "min-w-[200px] justify-start px-2 font-normal",
            !date && "text-muted-foreground"
          )}
        >
          <CalendarIcon className="text-muted-foreground" />
          {date ? format(date, "PPP") : <span>Pick a date</span>}
        </HudButton>
      </HudPopoverTrigger>
      <HudPopoverContent className="w-auto p-0" align="start">
        <HudCalendar mode="single" selected={date} onSelect={setDate} />
      </HudPopoverContent>
    </HudPopover>
  )
}

function DatePickerWithRange() {
  const [date, setDate] = React.useState<DateRange | undefined>({
    from: new Date(new Date().getFullYear(), 0, 20),
    to: addDays(new Date(new Date().getFullYear(), 0, 20), 20),
  })

  return (
    <HudPopover>
      <HudPopoverTrigger asChild>
        <HudButton
          id="date"
          variant={"outline"}
          className={cn(
            "w-fit justify-start px-2 font-normal",
            !date && "text-muted-foreground"
          )}
        >
          <CalendarIcon className="text-muted-foreground" />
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
            <span>Pick a date</span>
          )}
        </HudButton>
      </HudPopoverTrigger>
      <HudPopoverContent className="w-auto p-0" align="start">
        <HudCalendar
          mode="range"
          defaultMonth={date?.from}
          selected={date}
          onSelect={setDate}
          numberOfMonths={2}
        />
      </HudPopoverContent>
    </HudPopover>
  )
}

function DataPickerWithDropdowns() {
  const [date, setDate] = React.useState<Date>()
  const [open, setOpen] = React.useState(false)
  const isMobile = useIsMobile(450)

  if (isMobile) {
    return (
      <HudDrawer open={open} onOpenChange={setOpen}>
        <HudDrawerTrigger asChild>
          <HudButton
            variant="outline"
            className={cn(
              "min-w-[200px] justify-start px-2 font-normal",
              !date && "text-muted-foreground"
            )}
          >
            {date ? format(date, "PPP") : <span>Pick a date</span>}
            <CalendarIcon className="text-muted-foreground ml-auto" />
          </HudButton>
        </HudDrawerTrigger>
        <HudDrawerContent>
          <HudDrawerHeader className="sr-only">
            <HudDrawerTitle>HudSelect a date</HudDrawerTitle>
            <HudDrawerDescription>
              Pick a date for your appointment.
            </HudDrawerDescription>
          </HudDrawerHeader>
          <HudCalendar
            mode="single"
            selected={date}
            onSelect={(day) => {
              setDate(day)
              setOpen(false)
            }}
          />
        </HudDrawerContent>
      </HudDrawer>
    )
  }

  return (
    <HudPopover open={open} onOpenChange={setOpen}>
      <HudPopoverTrigger asChild>
        <HudButton
          variant="outline"
          className={cn(
            "min-w-[200px] justify-start px-2 font-normal",
            !date && "text-muted-foreground"
          )}
        >
          {date ? format(date, "PPP") : <span>Pick a date</span>}
          <CalendarIcon className="text-muted-foreground ml-auto" />
        </HudButton>
      </HudPopoverTrigger>
      <HudPopoverContent className="w-auto p-0" align="start">
        <HudCalendar
          mode="single"
          selected={date}
          onSelect={setDate}
          captionLayout="dropdown"
        />
        <div className="flex gap-2 border-t p-2">
          <HudButton
            variant="outline"
            size="sm"
            className="w-full"
            onClick={() => setOpen(false)}
          >
            Done
          </HudButton>
        </div>
      </HudPopoverContent>
    </HudPopover>
  )
}
