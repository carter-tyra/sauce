"use client"

import { useState } from "react"
import { HudKeyboard, type KeyConfig } from "@/registry/sauce/ui/hud-keyboard"
import { HudCard } from "@/registry/sauce/ui/hud-card"
import { HudBadge } from "@/registry/sauce/ui/hud-badge"

export default function KeyboardPage() {
  const [lastKey, setLastKey] = useState<string>("")
  const [keyPresses, setKeyPresses] = useState<string[]>([])

  const handleKeyPress = (key: string) => {
    setLastKey(key)
    setKeyPresses((prev) => [...prev.slice(-9), key])
  }

  // Compact layout example
  const compactLayout: KeyConfig[][] = [
    [
      { label: "esc", width: 1, variant: "modifier" },
      { label: "1", width: 1 },
      { label: "2", width: 1 },
      { label: "3", width: 1 },
      { label: "4", width: 1 },
      { label: "5", width: 1 },
      { label: "6", width: 1 },
      { label: "7", width: 1 },
      { label: "8", width: 1 },
      { label: "9", width: 1 },
      { label: "0", width: 1 },
      { label: "del", width: 1.5, variant: "accent" },
    ],
    [
      { label: "tab", width: 1.5, variant: "modifier" },
      { label: "Q", width: 1 },
      { label: "W", width: 1 },
      { label: "E", width: 1 },
      { label: "R", width: 1 },
      { label: "T", width: 1 },
      { label: "Y", width: 1 },
      { label: "U", width: 1 },
      { label: "I", width: 1 },
      { label: "O", width: 1 },
      { label: "P", width: 1 },
    ],
    [
      { label: "caps", width: 1.75, variant: "modifier" },
      { label: "A", width: 1 },
      { label: "S", width: 1 },
      { label: "D", width: 1 },
      { label: "F", width: 1 },
      { label: "G", width: 1 },
      { label: "H", width: 1 },
      { label: "J", width: 1 },
      { label: "K", width: 1 },
      { label: "L", width: 1 },
      { label: "enter", width: 1.75, variant: "modifier" },
    ],
    [
      { label: "shift", width: 2, variant: "modifier" },
      { label: "Z", width: 1 },
      { label: "X", width: 1 },
      { label: "C", width: 1 },
      { label: "V", width: 1 },
      { label: "B", width: 1 },
      { label: "N", width: 1 },
      { label: "M", width: 1 },
      { label: ",", width: 1 },
      { label: ".", width: 1 },
      { label: "shift", width: 2, variant: "modifier" },
    ],
    [
      { label: "ctrl", width: 1.5, variant: "modifier" },
      { label: "alt", width: 1.5, variant: "modifier" },
      { label: "space", width: 6 },
      { label: "alt", width: 1.5, variant: "modifier" },
      { label: "ctrl", width: 1.5, variant: "modifier" },
    ],
  ]

  return (
    <div className="min-h-screen bg-black p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="space-y-4">
          <h1 className="text-4xl font-bold text-white font-mono tracking-tight">HUD KEYBOARD</h1>
          <p className="text-white/60 font-mono text-sm max-w-2xl">
            A monochromatic HUD-style keyboard component with customizable layouts, glowing effects, and smooth
            animations. Perfect for futuristic interfaces and high-tech applications.
          </p>
        </div>

        {/* Key Press Monitor */}
        <HudCard>
          <div className="space-y-4">
            <h3 className="text-sm font-mono text-white/60 uppercase tracking-wider">Key Press Monitor</h3>
            <div className="flex items-center gap-4">
              <div className="flex-1">
                <div className="text-xs text-white/40 font-mono mb-2">LAST KEY</div>
                <div className="text-2xl font-mono text-white">{lastKey || "—"}</div>
              </div>
              <div className="flex-1">
                <div className="text-xs text-white/40 font-mono mb-2">HISTORY</div>
                <div className="flex gap-2 flex-wrap">
                  {keyPresses.length === 0 ? (
                    <span className="text-white/40 font-mono">—</span>
                  ) : (
                    keyPresses.map((key, i) => (
                      <HudBadge key={i} variant="outline">
                        {key}
                      </HudBadge>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>
        </HudCard>

        {/* Full Keyboard */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-white font-mono">Full Layout</h2>
          <div className="overflow-x-auto">
            <HudKeyboard onKeyPress={handleKeyPress} />
          </div>
        </div>

        {/* Compact Keyboard */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-white font-mono">Compact Layout</h2>
          <div className="overflow-x-auto">
            <HudKeyboard customKeys={compactLayout} onKeyPress={handleKeyPress} />
          </div>
        </div>

        {/* Without Corners */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-white font-mono">Without Corner Brackets</h2>
          <div className="overflow-x-auto">
            <HudKeyboard customKeys={compactLayout} onKeyPress={handleKeyPress} showCorners={false} />
          </div>
        </div>

        {/* Features */}
        <HudCard>
          <div className="space-y-4">
            <h3 className="text-lg font-mono text-white uppercase tracking-wider">Features</h3>
            <ul className="space-y-2 text-white/60 font-mono text-sm">
              <li>• Customizable layouts (full, compact, custom)</li>
              <li>• Glowing hover and press effects</li>
              <li>• Corner brackets for HUD aesthetic</li>
              <li>• Smooth motion/react animations</li>
              <li>• Keyboard event handling</li>
              <li>• Accessible with ARIA labels</li>
              <li>• Different key variants (default, modifier, function, accent)</li>
              <li>• Customizable key widths</li>
              <li>• Scanline effect overlay</li>
            </ul>
          </div>
        </HudCard>
      </div>
    </div>
  )
}
