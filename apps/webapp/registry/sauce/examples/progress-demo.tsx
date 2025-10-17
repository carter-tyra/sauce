"use client"

import * as React from "react"

import { HudProgress } from "@/registry/sauce/ui/hud-progress"

export default function ProgressDemo() {
  const [progress, setProgress] = React.useState(13)

  React.useEffect(() => {
    const timer = setTimeout(() => setProgress(66), 500)
    return () => clearTimeout(timer)
  }, [])

  return <HudProgress value={progress} className="w-[60%]" />
}
