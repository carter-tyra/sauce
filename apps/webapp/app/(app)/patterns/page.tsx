"use client"

import { useState } from "react"
import { HudPattern, HudPatternGrid } from "@/registry/sauce/ui/hud-pattern"
import { HudContainer } from "@/registry/sauce/ui/hud-container"

const allPatterns = [
  { variant: "wireframe-sphere" as const, id: "085", color: "white" as const },
  { variant: "wireframe-torus" as const, id: "086", color: "white" as const },
  { variant: "checkered-wave" as const, id: "087", color: "white" as const },
  { variant: "grid-pyramid" as const, id: "088", color: "white" as const },
  { variant: "radial-circles" as const, id: "089", color: "white" as const },
  { variant: "spiral-vortex" as const, id: "090", color: "white" as const },
  { variant: "spiral-tunnel" as const, id: "091", color: "white" as const },
  { variant: "wireframe-cone" as const, id: "092", color: "white" as const },
  { variant: "wireframe-torus" as const, id: "093", color: "cyan" as const },
  { variant: "radial-circles" as const, id: "094", color: "white" as const },
  { variant: "wave-grid" as const, id: "095", color: "white" as const },
  { variant: "grid-cube" as const, id: "096", color: "white" as const },
  { variant: "wireframe-cone" as const, id: "097", color: "white" as const },
  { variant: "checkered-flat" as const, id: "098", color: "white" as const },
  { variant: "wireframe-sphere" as const, id: "099", color: "white" as const },
  { variant: "spiral-vortex" as const, id: "100", color: "white" as const },
  { variant: "perspective-grid" as const, id: "101", color: "white" as const },
  { variant: "radial-circles" as const, id: "102", color: "white" as const },
  { variant: "grid-cube" as const, id: "103", color: "white" as const },
  { variant: "wireframe-torus" as const, id: "104", color: "white" as const },
  { variant: "spiral-tunnel" as const, id: "105", color: "white" as const },
  { variant: "grid-pyramid" as const, id: "106", color: "white" as const },
  { variant: "wireframe-sphere" as const, id: "107", color: "white" as const },
  { variant: "checkered-flat" as const, id: "108", color: "white" as const },
]

export default function PatternsPage() {
  const [selectedPattern, setSelectedPattern] = useState<string>("085")
  const [selectedColor, setSelectedColor] = useState<"white" | "cyan" | "green" | "red" | "yellow">("white")
  const [glowEnabled, setGlowEnabled] = useState(false)
  const [animationEnabled, setAnimationEnabled] = useState(false)

  return (
    <div className="min-h-screen bg-black p-8">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header */}
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="w-1 h-12 bg-gradient-to-b from-cyan-400 to-transparent" />
            <div>
              <h1 className="text-4xl font-bold text-white tracking-tight">HUD GEOMETRIC PATTERNS</h1>
              <p className="text-white/60 mt-2 font-mono text-sm tracking-wider">RETRO-FUTURISTIC OP-ART COMPONENTS</p>
            </div>
          </div>
        </div>

        {/* Main Pattern Grid */}
        <HudContainer title="PATTERN LIBRARY" label="24 GEOMETRIC VARIANTS" className="p-8">
          <HudPatternGrid
            patterns={allPatterns}
            columns={6}
            size="md"
            glow={glowEnabled}
            animated={animationEnabled}
            selectable
            selectedId={selectedPattern}
            onSelect={setSelectedPattern}
          />
        </HudContainer>

        {/* Controls */}
        <HudContainer title="PATTERN CONTROLS" label="CUSTOMIZATION OPTIONS" className="p-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Color Selection */}
            <div className="space-y-4">
              <h3 className="text-white font-mono text-sm tracking-wider">COLOR SCHEME</h3>
              <div className="flex gap-2">
                {(["white", "cyan", "green", "red", "yellow"] as const).map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={cn(
                      "w-10 h-10 rounded border-2 transition-all",
                      color === "white" && "bg-white",
                      color === "cyan" && "bg-cyan-400",
                      color === "green" && "bg-green-400",
                      color === "red" && "bg-red-400",
                      color === "yellow" && "bg-yellow-400",
                      selectedColor === color ? "border-white scale-110" : "border-white/20",
                    )}
                  />
                ))}
              </div>
            </div>

            {/* Effects */}
            <div className="space-y-4">
              <h3 className="text-white font-mono text-sm tracking-wider">VISUAL EFFECTS</h3>
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-white/80 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={glowEnabled}
                    onChange={(e) => setGlowEnabled(e.target.checked)}
                    className="w-4 h-4"
                  />
                  <span className="font-mono text-sm">GLOW EFFECT</span>
                </label>
                <label className="flex items-center gap-2 text-white/80 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={animationEnabled}
                    onChange={(e) => setAnimationEnabled(e.target.checked)}
                    className="w-4 h-4"
                  />
                  <span className="font-mono text-sm">ANIMATION</span>
                </label>
              </div>
            </div>

            {/* Selected Pattern Info */}
            <div className="space-y-4">
              <h3 className="text-white font-mono text-sm tracking-wider">SELECTED PATTERN</h3>
              <div className="text-white/60 font-mono text-xs space-y-1">
                <div>ID: {selectedPattern}</div>
                <div>COLOR: {selectedColor.toUpperCase()}</div>
                <div>GLOW: {glowEnabled ? "ENABLED" : "DISABLED"}</div>
                <div>ANIMATION: {animationEnabled ? "ENABLED" : "DISABLED"}</div>
              </div>
            </div>
          </div>
        </HudContainer>

        {/* Individual Pattern Showcase */}
        <HudContainer title="PATTERN VARIANTS" label="SIZE COMPARISON" className="p-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {(["sm", "md", "lg", "xl"] as const).map((size) => (
              <div key={size} className="flex flex-col items-center gap-4">
                <HudPattern
                  variant="wireframe-sphere"
                  size={size}
                  color={selectedColor}
                  glow={glowEnabled}
                  animated={animationEnabled}
                  patternId={`SIZE-${size.toUpperCase()}`}
                />
                <span className="text-white/60 font-mono text-xs tracking-wider">{size.toUpperCase()}</span>
              </div>
            ))}
          </div>
        </HudContainer>

        {/* All Variants Showcase */}
        <HudContainer title="ALL PATTERN TYPES" label="COMPLETE COLLECTION" className="p-8">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {Object.keys({
              "wireframe-sphere": true,
              "wireframe-torus": true,
              "checkered-wave": true,
              "spiral-vortex": true,
              "grid-cube": true,
              "radial-circles": true,
              "perspective-grid": true,
              "wave-grid": true,
              "checkered-flat": true,
              "wireframe-cone": true,
              "spiral-tunnel": true,
              "grid-pyramid": true,
            }).map((variant, index) => (
              <div key={variant} className="flex flex-col items-center gap-2">
                <HudPattern
                  variant={variant as any}
                  size="md"
                  color={selectedColor}
                  glow={glowEnabled}
                  animated={animationEnabled}
                  patternId={String(index + 1).padStart(3, "0")}
                />
                <span className="text-white/40 font-mono text-[10px] tracking-wider text-center">
                  {variant.toUpperCase().replace(/-/g, " ")}
                </span>
              </div>
            ))}
          </div>
        </HudContainer>

        {/* Usage Example */}
        <HudContainer title="USAGE EXAMPLE" label="IMPLEMENTATION CODE" className="p-8">
          <pre className="text-green-400 font-mono text-xs overflow-x-auto">
            {`import { HudPattern, HudPatternGrid } from '@/components/sauce/hud-pattern'

// Single Pattern
<HudPattern
  variant="wireframe-sphere"
  size="lg"
  color="cyan"
  glow={true}
  animated={true}
  patternId="001"
/>

// Pattern Grid
<HudPatternGrid
  patterns={[
    { variant: 'wireframe-sphere', id: '001', color: 'white' },
    { variant: 'spiral-vortex', id: '002', color: 'cyan' },
    { variant: 'grid-cube', id: '003', color: 'green' },
  ]}
  columns={6}
  size="md"
  glow={true}
  selectable={true}
  onSelect={(id) => console.log('Selected:', id)}
/>`}
          </pre>
        </HudContainer>
      </div>
    </div>
  )
}

function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(" ")
}
