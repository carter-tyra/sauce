import { HudTargetingSystem } from "@/registry/sauce/ui/hud-targeting-system"

export default function TargetingSystemDemo() {
  return (
    <div className="flex items-center justify-center p-8">
      <HudTargetingSystem size={300} tracking={true} locked={false} />
    </div>
  )
}
