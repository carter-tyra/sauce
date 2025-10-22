import { HudSkeleton } from "@/registry/sauce/ui/hud-skeleton"

export default function SkeletonDemo() {
  return (
    <div className="flex items-center space-x-4">
      <HudSkeleton className="h-12 w-12 rounded-none" />
      <div className="space-y-2">
        <HudSkeleton className="h-4 w-[250px]" />
        <HudSkeleton className="h-4 w-[200px]" />
      </div>
    </div>
  )
}
