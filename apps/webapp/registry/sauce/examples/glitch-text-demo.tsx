"use client"

import { HudGlitchText } from "@/registry/sauce/ui/hud-glitch-text"

export default function GlitchTextDemo() {
  return (
    <div className="flex flex-col items-center gap-8">
      <HudGlitchText
        text="HOVER ME"
        intensity="medium"
        trigger="hover"
        className="text-4xl"
      />
      <HudGlitchText
        text="ALWAYS GLITCHING"
        intensity="high"
        trigger="always"
        className="text-2xl"
      />
      <HudGlitchText
        text="ONE TIME EFFECT"
        intensity="low"
        trigger="once"
        duration={2000}
        className="text-xl"
      />
    </div>
  )
}
