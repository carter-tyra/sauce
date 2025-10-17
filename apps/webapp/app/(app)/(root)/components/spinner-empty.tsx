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
          <HudSpinner />
        </HudEmptyMedia>
        <HudEmptyTitle>Processing your request</HudEmptyTitle>
        <HudEmptyDescription>
          Please wait while we process your request. Do not refresh the page.
        </HudEmptyDescription>
      </HudEmptyHeader>
      <HudEmptyContent>
        <HudButton variant="outline" size="sm">
          Cancel
        </HudButton>
      </HudEmptyContent>
    </HudEmpty>
  )
}