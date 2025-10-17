"use client"

import { useState } from "react"
import { HudImage, HudImageFrame, HudImageComparison, HudImageGrid } from "@/registry/sauce/ui/hud-image"
import { HudCard } from "@/registry/sauce/ui/hud-card"
import { HudButton } from "@/registry/sauce/ui/hud-button"

export default function ImagesPage() {
  const [selectedMask, setSelectedMask] = useState<"none" | "circle" | "hexagon" | "octagon" | "rounded">("none")
  const [selectedTint, setSelectedTint] = useState<"none" | "red" | "cyan" | "green" | "purple">("none")
  const [showScanlines, setShowScanlines] = useState(false)
  const [showGlow, setShowGlow] = useState(false)

  return (
    <div className="container mx-auto p-8 space-y-12">
      {/* Header */}
      <div className="space-y-4">
        <h1 className="text-4xl font-brut-bold text-white/90 uppercase tracking-tight">HUD Image Components</h1>
        <p className="text-xs text-white/60 font-mono uppercase tracking-[-0.03em]">
          Retro-futuristic image components with scanline effects, geometric masks, and HUD styling
        </p>
      </div>

      {/* Basic Images */}
      <section className="space-y-6">
        <h2 className="text-2xl font-brut-bold text-white/90 uppercase tracking-tight">Basic Images</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <HudCard>
            <div className="p-6 space-y-4">
              <h3 className="text-sm font-mono text-white/60 uppercase tracking-[-0.03em]">Default</h3>
              <HudImage src="/placeholder.svg?height=200&width=200" alt="Default image" size="full" />
            </div>
          </HudCard>

          <HudCard>
            <div className="p-6 space-y-4">
              <h3 className="text-sm font-mono text-white/60 uppercase tracking-[-0.03em]">With Corners</h3>
              <HudImage src="/placeholder.svg?height=200&width=200" alt="Image with corners" size="full" corners />
            </div>
          </HudCard>

          <HudCard>
            <div className="p-6 space-y-4">
              <h3 className="text-sm font-mono text-white/60 uppercase tracking-[-0.03em]">With Glow</h3>
              <HudImage src="/placeholder.svg?height=200&width=200" alt="Image with glow" size="full" glow />
            </div>
          </HudCard>
        </div>
      </section>

      {/* Scanline Effect */}
      <section className="space-y-6">
        <h2 className="text-2xl font-brut-bold text-white/90 uppercase tracking-tight">Scanline Effect</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <HudCard>
            <div className="p-6 space-y-4">
              <h3 className="text-sm font-mono text-white/60 uppercase tracking-[-0.03em]">Without Scanlines</h3>
              <HudImage src="/images/futuristic-portrait.jpg" alt="Without scanlines" size="full" corners />
            </div>
          </HudCard>

          <HudCard>
            <div className="p-6 space-y-4">
              <h3 className="text-sm font-mono text-white/60 uppercase tracking-[-0.03em]">With Scanlines</h3>
              <HudImage src="/images/futuristic-portrait.jpg" alt="With scanlines" size="full" corners scanlines />
            </div>
          </HudCard>
        </div>
      </section>

      {/* Geometric Masks */}
      <section className="space-y-6">
        <h2 className="text-2xl font-brut-bold text-white/90 uppercase tracking-tight">Geometric Masks</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
          <HudCard>
            <div className="p-6 space-y-4">
              <h3 className="text-sm font-mono text-white/60 uppercase text-center tracking-[-0.03em]">None</h3>
              <HudImage src="images/abstract-tech-interface.png" alt="No mask" size="full" mask="none" scanlines glow />
            </div>
          </HudCard>

          <HudCard>
            <div className="p-6 space-y-4">
              <h3 className="text-sm font-mono text-white/60 uppercase text-center tracking-[-0.03em]">Circle</h3>
              <HudImage src="images/abstract-tech-interface.png" alt="Circle mask" size="full" mask="circle" scanlines glow />
            </div>
          </HudCard>

          <HudCard>
            <div className="p-6 space-y-4">
              <h3 className="text-sm font-mono text-white/60 uppercase text-center tracking-[-0.03em]">Hexagon</h3>
              <HudImage src="images/abstract-tech-interface.png" alt="Hexagon mask" size="full" mask="hexagon" scanlines glow />
            </div>
          </HudCard>

          <HudCard>
            <div className="p-6 space-y-4">
              <h3 className="text-sm font-mono text-white/60 uppercase text-center tracking-[-0.03em]">Octagon</h3>
              <HudImage src="images/abstract-tech-interface.png" alt="Octagon mask" size="full" mask="octagon" scanlines glow />
            </div>
          </HudCard>

          <HudCard>
            <div className="p-6 space-y-4">
              <h3 className="text-sm font-mono text-white/60 uppercase text-center tracking-[-0.03em]">Rounded</h3>
              <HudImage src="images/abstract-tech-interface.png" alt="Rounded mask" size="full" mask="rounded" scanlines glow />
            </div>
          </HudCard>
        </div>
      </section>

      {/* Color Tints */}
      <section className="space-y-6">
        <h2 className="text-2xl font-brut-bold text-white/90 uppercase tracking-tight">Color Tints</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
          <HudCard>
            <div className="p-6 space-y-4">
              <h3 className="text-sm font-mono text-white/60 uppercase text-center tracking-[-0.03em]">None</h3>
              <HudImage
                src="/images/cyberpunk-city.png"
                alt="No tint"
                size="full"
                mask="circle"
                scanlines
                tint="none"
              />
            </div>
          </HudCard>

          <HudCard>
            <div className="p-6 space-y-4">
              <h3 className="text-sm font-mono text-red-500 uppercase text-center tracking-[-0.03em]">Red</h3>
              <HudImage
                src="/images/cyberpunk-city.png"
                alt="Red tint"
                size="full"
                mask="circle"
                scanlines
                tint="red"
              />
            </div>
          </HudCard>

          <HudCard>
            <div className="p-6 space-y-4">
              <h3 className="text-sm font-mono text-cyan-500 uppercase text-center tracking-[-0.03em]">Cyan</h3>
              <HudImage
                src="/images/cyberpunk-city.png"
                alt="Cyan tint"
                size="full"
                mask="circle"
                scanlines
                tint="cyan"
              />
            </div>
          </HudCard>

          <HudCard>
            <div className="p-6 space-y-4">
              <h3 className="text-sm font-mono text-green-500 uppercase text-center tracking-[-0.03em]">Green</h3>
              <HudImage
                src="images/cyberpunk-city.png"
                alt="Green tint"
                size="full"
                mask="circle"
                scanlines
                tint="green"
              />
            </div>
          </HudCard>

          <HudCard>
            <div className="p-6 space-y-4">
              <h3 className="text-sm font-mono text-purple-500 uppercase text-center tracking-[-0.03em]">Purple</h3>
              <HudImage
                src="images/cyberpunk-city.png"
                alt="Purple tint"
                size="full"
                mask="circle"
                scanlines
                tint="purple"
              />
            </div>
          </HudCard>
        </div>
      </section>

      {/* Image Frame */}
      <section className="space-y-6">
        <h2 className="text-2xl font-brut-bold text-white/90 uppercase tracking-tight">Image Frame with Metadata</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <HudImageFrame
            src="images/futuristic-explorer.png"
            alt="Character profile"
            label="PROFILE_001"
            status="ACTIVE"
            size="full"
            scanlines
            glow
            metadata={[
              { label: "ID", value: "USR-7834" },
              { label: "STATUS", value: "ONLINE" },
              { label: "LEVEL", value: "42" },
            ]}
          />

          <HudImageFrame
            src="images/futuristic-vehicle.png"
            alt="Vehicle scan"
            label="SCAN_RESULT"
            status="ANALYZING"
            size="full"
            mask="hexagon"
            scanlines
            glow
            metadata={[
              { label: "TYPE", value: "VEHICLE" },
              { label: "THREAT", value: "LOW" },
              { label: "DISTANCE", value: "2.4KM" },
            ]}
          />
        </div>
      </section>

      {/* Image Comparison */}
      <section className="space-y-6">
        <h2 className="text-2xl font-brut-bold text-white/90 uppercase tracking-tight">Image Comparison</h2>
        <HudCard>
          <div className="p-6 space-y-4">
            <h3 className="text-sm font-mono text-white/60 uppercase tracking-[-0.03em]">Drag to compare images</h3>
            <HudImageComparison
              beforeSrc="images/before-enhancement.jpg"
              afterSrc="images/after-enhancement.jpg"
              beforeLabel="ORIGINAL"
              afterLabel="ENHANCED"
            />
          </div>
        </HudCard>
      </section>

      {/* Image Grid */}
      <section className="space-y-6">
        <h2 className="text-2xl font-brut-bold text-white/90 uppercase tracking-tight">Image Grid</h2>
        <HudImageGrid
          columns={3}
          gap="md"
          images={[
            { src: "images/tech-1.jpg", alt: "Tech 1", label: "SCAN_001" },
            { src: "images/tech-2.jpg", alt: "Tech 2", label: "SCAN_002" },
            { src: "images/tech-3.jpg", alt: "Tech 3", label: "SCAN_003" },
            { src: "images/tech-4.jpg", alt: "Tech 4", label: "SCAN_004" },
            { src: "images/tech-5.jpg", alt: "Tech 5", label: "SCAN_005" },
            { src: "images/tech-6.jpg", alt: "Tech 6", label: "SCAN_006" },
          ]}
        />
      </section>

      {/* Interactive Customizer */}
      <section className="space-y-6">
        <h2 className="text-2xl font-brut-bold text-white/90 uppercase tracking-tight">Interactive Customizer</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <HudCard>
            <div className="p-6 space-y-6">
              <h3 className="text-sm font-mono text-white/60 uppercase tracking-[-0.03em]">Controls</h3>

              <div className="space-y-4">
                <div>
                  <label className="text-xs font-mono text-white/60 uppercase mb-2 block tracking-[-0.03em]">Mask Shape</label>
                  <div className="flex gap-2 flex-wrap">
                    {(["none", "circle", "hexagon", "octagon", "rounded"] as const).map((mask) => (
                      <HudButton
                        key={mask}
                        variant={selectedMask === mask ? "default" : "ghost"}
                        size="sm"
                        onClick={() => setSelectedMask(mask)}
                      >
                        {mask}
                      </HudButton>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-xs font-mono text-white/60 uppercase mb-2 block tracking-[-0.03em]">Color Tint</label>
                  <div className="flex gap-2 flex-wrap">
                    {(["none", "red", "cyan", "green", "purple"] as const).map((tint) => (
                      <HudButton
                        key={tint}
                        variant={selectedTint === tint ? "default" : "ghost"}
                        size="sm"
                        onClick={() => setSelectedTint(tint)}
                      >
                        {tint}
                      </HudButton>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={showScanlines}
                      onChange={(e) => setShowScanlines(e.target.checked)}
                      className="w-4 h-4"
                    />
                    <span className="text-sm font-mono text-white uppercase tracking-[-0.03em]">Scanlines</span>
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={showGlow}
                      onChange={(e) => setShowGlow(e.target.checked)}
                      className="w-4 h-4"
                    />
                    <span className="text-sm font-mono text-white uppercase tracking-[-0.03em]">Glow Effect</span>
                  </label>
                </div>
              </div>
            </div>
          </HudCard>

          <HudCard>
            <div className="p-6 space-y-4">
              <h3 className="text-sm font-mono text-white/60 uppercase tracking-[-0.03em]">Preview</h3>
              <div className="flex items-center justify-center min-h-[400px]">
                <HudImage
                  src="images/futuristic-interface.jpg"
                  alt="Customizable preview"
                  size="lg"
                  mask={selectedMask}
                  tint={selectedTint}
                  scanlines={showScanlines}
                  glow={showGlow}
                  corners
                  zoom
                />
              </div>
            </div>
          </HudCard>
        </div>
      </section>
    </div>
  )
}
