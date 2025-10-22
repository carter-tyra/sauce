import { HudButton } from "@/registry/sauce/ui/hud-button"
import {
  HudEmpty,
  HudEmptyContent,
  HudEmptyDescription,
  HudEmptyHeader,
  HudEmptyMedia,
  HudEmptyTitle,
} from "@/registry/sauce/ui/hud-empty"
import { HudSpinner } from "@/registry/sauce/ui/hud-spinner"

export function SpinnerEmpty() {
  return (
    <HudEmpty className="w-full border md:p-6">
      <HudEmptyHeader>
        <HudEmptyMedia variant="icon">
          <HudSpinner className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs" />
        </HudEmptyMedia>
        <HudEmptyTitle className="text-primary/90 font-mono tracking-[-0.03em] text-xs">Processing your request</HudEmptyTitle>
        <HudEmptyDescription className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs">
          Please wait while we process your request. Do not refresh the page.
        </HudEmptyDescription>
      </HudEmptyHeader>
      <HudEmptyContent>
        <HudButton variant="outline" size="sm" className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs">
          Cancel
        </HudButton>
      </HudEmptyContent>
    </HudEmpty>
  )
}