import { HudMatrixRain } from "@/registry/sauce/ui/hud-matrix-rain"

export default function HudMatrixRainDemo() {
  return (
    <div className="relative overflow-hidden rounded-lg border">
      <HudMatrixRain height={300} density={20} speed={50} chars="01" />
    </div>
  )
}
