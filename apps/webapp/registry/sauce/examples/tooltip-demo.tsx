import { HudButton } from "@/registry/sauce/ui/hud-button"
import {
  HudTooltip,
  HudTooltipContent,
  HudTooltipTrigger,
} from "@/registry/sauce/ui/hud-tooltip"

export default function TooltipDemo() {
  return (
    <HudTooltip>
      <HudTooltipTrigger asChild>
        <HudButton
          variant="outline"
          className="text-foreground-secondary border-border border font-mono text-xs tracking-[-0.03em]"
        >
          Hover
        </HudButton>
      </HudTooltipTrigger>
      <HudTooltipContent className="border-border border bg-black/95">
        <p className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
          Add to library
        </p>
      </HudTooltipContent>
    </HudTooltip>
  )
}
