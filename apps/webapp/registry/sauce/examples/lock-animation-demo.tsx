"use client"

import { useState } from "react"

import { HudLockAnimation } from "@/registry/sauce/ui/hud-lock-animation"

export default function LockAnimationDemo() {
  const [mechanical, setMechanical] = useState(false)
  const [digital, setDigital] = useState(false)
  const [combination, setCombination] = useState(false)

  return (
    <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
      <div className="flex flex-col items-center gap-4">
        <HudLockAnimation
          size={150}
          locked={mechanical}
          type="mechanical"
          onToggle={setMechanical}
        />
        <div className="text-muted-foreground font-mono text-xs uppercase">
          Mechanical
        </div>
      </div>
      <div className="flex flex-col items-center gap-4">
        <HudLockAnimation
          size={150}
          locked={digital}
          type="digital"
          onToggle={setDigital}
        />
        <div className="text-muted-foreground font-mono text-xs uppercase">
          Digital
        </div>
      </div>
      <div className="flex flex-col items-center gap-4">
        <HudLockAnimation
          size={150}
          locked={combination}
          type="combination"
          onToggle={setCombination}
        />
        <div className="text-muted-foreground font-mono text-xs uppercase">
          Combination
        </div>
      </div>
    </div>
  )
}
