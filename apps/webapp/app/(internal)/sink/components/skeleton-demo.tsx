import { HudCard, HudCardContent, HudCardHeader } from "@/registry/sauce/ui/hud-card"
import { HudSkeleton } from "@/registry/sauce/ui/hud-skeleton"

export function SkeletonDemo() {
  return (
    <div className="flex w-full flex-wrap items-start gap-4">
      <div className="flex items-center gap-4">
        <HudSkeleton className="size-10 shrink-0 " />
        <div className="grid gap-2">
          <HudSkeleton className="h-4 w-[150px]" />
          <HudSkeleton className="h-4 w-[100px]" />
        </div>
      </div>
      <div className="flex w-full flex-wrap items-start gap-4">
        {Array.from({ length: 3 }).map((_, index) => (
          <HudCard key={index} className="w-full @md:w-auto @md:min-w-sm">
            <HudCardHeader>
              <HudSkeleton className="h-4 w-2/3" />
              <HudSkeleton className="h-4 w-1/2" />
            </HudCardHeader>
            <HudCardContent>
              <HudSkeleton className="aspect-square w-full" />
            </HudCardContent>
          </HudCard>
        ))}
      </div>
    </div>
  )
}
