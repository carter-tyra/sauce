"use client"

import * as React from "react"
import { CalendarPlusIcon } from "lucide-react"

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
import { HudLabel } from "@/registry/sauce/ui/hud-label"

export default function Calendar32() {
  const [open, setOpen] = React.useState(false)
  const [date, setDate] = React.useState<Date | undefined>(undefined)

  return (
    <div className="flex flex-col gap-3">
      <HudLabel htmlFor="date" className="px-1">
        Date of birth
      </HudLabel>
      <HudDrawer open={open} onOpenChange={setOpen}>
        <HudDrawerTrigger asChild>
          <HudButton
            variant="outline"
            id="date"
            className="w-48 justify-between font-normal"
          >
            {date ? date.toLocaleDateString() : "Select date"}
            <CalendarPlusIcon />
          </HudButton>
        </HudDrawerTrigger>
        <HudDrawerContent className="w-auto overflow-hidden p-0">
          <HudDrawerHeader className="sr-only">
            <HudDrawerTitle>Select date</HudDrawerTitle>
            <HudDrawerDescription>Set your date of birth</HudDrawerDescription>
          </HudDrawerHeader>
          <HudCalendar
            mode="single"
            selected={date}
            captionLayout="dropdown"
            onSelect={(date) => {
              setDate(date)
              setOpen(false)
            }}
            className="mx-auto [--cell-size:clamp(0px,calc(100vw/7.5),52px)]"
          />
        </HudDrawerContent>
      </HudDrawer>
      <div className="text-muted-foreground px-1 text-sm">
        This example works best on mobile.
      </div>
    </div>
  )
}
