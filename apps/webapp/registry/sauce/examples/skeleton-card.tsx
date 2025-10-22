import { HudSkeleton } from "@/registry/sauce/ui/hud-skeleton"

export default function SkeletonCard() {
  return (
    <div className="flex flex-col space-y-3">
      <HudSkeleton className="h-[125px] w-[250px] rounded-none" />
      <div className="space-y-2">
        <HudSkeleton className="h-4 w-[250px]" />
        <HudSkeleton className="h-4 w-[200px]" />
      </div>
    </div>
  )
}
