import { HudButton } from "@/registry/sauce/ui/hud-button"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/registry/sauce/ui/hud-tooltip"

export default function TooltipDemo() {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <HudButton variant="outline">Hover</HudButton>
      </TooltipTrigger>
      <TooltipContent>
        <p>Add to library</p>
      </TooltipContent>
    </Tooltip>
  )
}
