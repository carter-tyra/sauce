import { HudPattern } from "@/registry/sauce/ui/hud-pattern"

export default function HudPatternDemo() {
  return (
    <div className="flex items-center justify-center p-8">
      <HudPattern
        variant="wireframe-sphere"
        size="lg"
        color="cyan"
        glow
        animated
      />
    </div>
  )
}
