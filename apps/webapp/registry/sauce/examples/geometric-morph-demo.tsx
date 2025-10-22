import { HudGeometricMorph } from "@/registry/sauce/ui/hud-geometric-morph"

export default function GeometricMorphDemo() {
  return (
    <div className="flex gap-4">
      <HudGeometricMorph size={200} shapes={6} speed={0.01} complexity={3} />
      <HudGeometricMorph size={200} shapes={8} speed={0.02} complexity={5} />
    </div>
  )
}
