import { HudTargetingSystem } from "@/registry/sauce/ui/hud-targeting-system"

export default function TargetingSystemLockedDemo() {
  return (
    <div className="flex items-center justify-center p-8">
      <HudTargetingSystem size={300} tracking={true} locked={true} />
    </div>
  )
}
