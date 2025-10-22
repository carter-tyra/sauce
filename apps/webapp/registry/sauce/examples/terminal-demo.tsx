"use client"

import { useState } from "react"

import { HudTerminal, TerminalLine } from "@/registry/sauce/ui/hud-terminal"

export default function TerminalDemo() {
  const [commands, setCommands] = useState<TerminalLine[]>([
    {
      content: "$ ls -la",
      type: "input",
    },
    {
      content: "total 48",
      type: "output",
    },
    {
      content: "drwxr-xr-x  12 user  staff   384 Jan 15 10:30 .",
      type: "output",
    },
    {
      content: "drwxr-xr-x   6 user  staff   192 Jan 14 09:15 ..",
      type: "output",
    },
    {
      content: "$ echo 'Hello, World!'",
      type: "input",
    },
    {
      content: "Hello, World!",
      type: "output",
    },
  ])

  const handleCommand = (cmd: string) => {
    setCommands([
      ...commands,
      {
        content: `$ ${cmd}`,
        type: "input",
      },
      {
        content: `Executed: ${cmd}`,
        type: "output",
      },
    ])
  }

  return <HudTerminal lines={commands} onCommand={handleCommand} />
}
