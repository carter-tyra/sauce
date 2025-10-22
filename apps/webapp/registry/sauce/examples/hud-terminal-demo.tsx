"use client"

import { useState } from "react"

import {
  HudTerminal,
  type TerminalLine,
} from "@/registry/sauce/ui/hud-terminal"

export default function HudTerminalDemo() {
  const [lines, setLines] = useState<TerminalLine[]>([
    { type: "output", content: "System initialized...", timestamp: "10:30:15" },
    {
      type: "success",
      content: "Connection established",
      timestamp: "10:30:16",
    },
  ])

  const handleCommand = (command: string) => {
    const timestamp = new Date().toLocaleTimeString("en-US", { hour12: false })

    // Add command response
    const response: TerminalLine = {
      type: "output",
      content: `Command executed: ${command}`,
      timestamp,
    }

    setLines((prev) => [...prev, response])
  }

  return (
    <HudTerminal
      lines={lines}
      onCommand={handleCommand}
      showTimestamp
      maxLines={100}
    />
  )
}
