import { HudReticle } from "@/registry/sauce/ui/hud-reticle"

export default function ReticleDemo() {
  return (
    <div className="grid grid-cols-2 gap-12 md:grid-cols-4">
      <div className="flex flex-col items-center gap-3">
        <HudReticle size={120} variant="crosshair" animated />
        <span className="text-muted-foreground font-mono text-xs">
          Crosshair
        </span>
      </div>
      <div className="flex flex-col items-center gap-3">
        <HudReticle size={120} variant="circle" />
        <span className="text-muted-foreground font-mono text-xs">Circle</span>
      </div>
      <div className="flex flex-col items-center gap-3">
        <HudReticle size={120} variant="square" />
        <span className="text-muted-foreground font-mono text-xs">Square</span>
      </div>
      <div className="flex flex-col items-center gap-3">
        <HudReticle size={120} variant="target" animated />
        <span className="text-muted-foreground font-mono text-xs">Target</span>
      </div>
    </div>
  )
}
