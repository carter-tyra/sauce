"use client"

import { useState } from "react"

import { HudKeyboard } from "@/registry/sauce/ui/hud-keyboard"

export default function KeyboardDemo() {
  const [lastKey, setLastKey] = useState<string>("")

  return (
    <div className="flex flex-col items-center gap-4">
      <HudKeyboard
        layout="full"
        onKeyPress={(key) => setLastKey(key)}
        showCorners={true}
        glowOnHover={true}
        className="origin-top scale-75"
      />
      {lastKey && (
        <div className="text-muted-foreground font-mono text-sm">
          Last key pressed:{" "}
          <span className="text-foreground font-bold">{lastKey}</span>
        </div>
      )}
    </div>
  )
}
