"use client"

import { useState } from "react"

import { HudButton } from "@/registry/sauce/ui/hud-button"
import { HudScanner } from "@/registry/sauce/ui/hud-scanner"

export default function ScannerDemo() {
  const [scanning, setScanning] = useState(false)
  const [detected] = useState([
    { x: 30, y: 40, label: "Target A" },
    { x: 70, y: 60, label: "Target B" },
  ])

  return (
    <div className="flex flex-col gap-4">
      <HudButton
        onClick={() => setScanning(!scanning)}
        variant="outline"
        className="font-mono text-sm"
      >
        {scanning ? "Stop Scanning" : "Start Scanning"}
      </HudButton>
      <HudScanner
        size={300}
        scanning={scanning}
        detected={detected}
        scanSpeed={2}
      />
    </div>
  )
}
