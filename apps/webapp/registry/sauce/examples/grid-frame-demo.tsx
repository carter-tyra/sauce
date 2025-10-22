import { HudGridFrame } from "@/registry/sauce/ui/hud-grid-frame"

export default function GridFrameDemo() {
  return (
    <HudGridFrame className="p-8">
      <div className="flex items-center justify-center">
        <h2 className="font-mono text-2xl font-bold">Content Area</h2>
      </div>
    </HudGridFrame>
  )
}
