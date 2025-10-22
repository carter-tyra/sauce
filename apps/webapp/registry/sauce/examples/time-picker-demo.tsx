"use client"

import { useState } from "react"

import { HudTimePicker } from "@/registry/sauce/ui/hud-time-picker"

export default function TimePickerDemo() {
  const [time, setTime] = useState("12:00")

  return (
    <div className="flex flex-col gap-4">
      <HudTimePicker value={time} onValueChange={setTime} />
      <div className="flex items-center gap-2">
        <span className="font-sauce">Selected time:</span>
        <span className="font-sauce font-bold">{time}</span>
      </div>
    </div>
  )
}
