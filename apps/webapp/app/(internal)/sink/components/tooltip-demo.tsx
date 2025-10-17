import { InfoIcon } from "lucide-react"

import { HudButton } from "@/registry/sauce/ui/hud-button"
import {
  HudTooltip,
  HudTooltipContent,
  HudTooltipTrigger,
} from "@/registry/sauce/ui/hud-tooltip"

export function TooltipDemo() {
  return (
    <div className="flex flex-wrap items-start gap-4">
      <HudTooltip>
        <HudTooltipTrigger asChild>
          <HudButton variant="outline">Hover</HudButton>
        </HudTooltipTrigger>
        <HudTooltipContent>
          <p>Add to library</p>
        </HudTooltipContent>
      </HudTooltip>
      <div className="flex gap-2">
        {["top", "right", "bottom", "left"].map((side) => (
          <HudTooltip key={side}>
            <HudTooltipTrigger asChild>
              <HudButton variant="outline" className="capitalize">
                {side}
              </HudButton>
            </HudTooltipTrigger>
            <HudTooltipContent side={side as "top" | "right" | "bottom" | "left"}>
              <p>Add to library</p>
            </HudTooltipContent>
          </HudTooltip>
        ))}
      </div>
      <HudTooltip>
        <HudTooltipTrigger asChild>
          <HudButton variant="ghost" size="icon">
            <InfoIcon />
            <span className="sr-only">Info</span>
          </HudButton>
        </HudTooltipTrigger>
        <HudTooltipContent>
          To learn more about how this works, check out the docs. If you have
          any questions, please reach out to us.
        </HudTooltipContent>
      </HudTooltip>
    </div>
  )
}
