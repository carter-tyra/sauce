import { HudTargetingSystem } from "@/registry/sauce/ui/hud-targeting-system"

export default function TargetingSystemStaticDemo() {
  return (
    <div className="flex items-center justify-center p-8">
      <HudTargetingSystem size={300} tracking={false} locked={false} />
    </div>
  )
}
