import { HudScanLineOverlay } from "@/registry/sauce/ui/hud-scan-line-overlay"

export default function ScanLineOverlayDemo() {
  return (
    <div className="flex flex-col gap-4">
      <HudScanLineOverlay speed={5} intensity="low" showVignette>
        <div className="bg-card flex h-64 items-center justify-center">
          <h3 className="font-mono text-lg">Low Intensity Scanlines</h3>
        </div>
      </HudScanLineOverlay>
      <HudScanLineOverlay speed={10} intensity="high" showNoise>
        <div className="bg-card flex h-64 items-center justify-center">
          <h3 className="font-mono text-lg">High Intensity with Noise</h3>
        </div>
      </HudScanLineOverlay>
    </div>
  )
}
