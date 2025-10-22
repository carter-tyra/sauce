import { IconArrowLeft, IconArrowRight } from "@tabler/icons-react"
import { CommandIcon, WavesIcon } from "lucide-react"

import { HudButton } from "@/registry/sauce/ui/hud-button"
import { HudButtonGroup } from "@/registry/sauce/ui/hud-button-group"
import {
  HudInputGroup,
  HudInputGroupAddon,
  HudInputGroupInput,
} from "@/registry/sauce/ui/hud-input-group"
import { HudKbd, HudKbdGroup } from "@/registry/sauce/ui/hud-kbd"
import {
  HudTooltip,
  HudTooltipContent,
  HudTooltipTrigger,
} from "@/registry/sauce/ui/hud-tooltip"

export function KbdDemo() {
  return (
    <div className="flex max-w-xs flex-col items-start gap-4">
      <div className="flex items-center gap-2">
        <HudKbd>Ctrl</HudKbd>
        <HudKbd>⌘K</HudKbd>
        <HudKbd>Ctrl + B</HudKbd>
      </div>
      <div className="flex items-center gap-2">
        <HudKbd>⌘</HudKbd>
        <HudKbd>C</HudKbd>
      </div>
      <HudKbdGroup>
        <HudKbd>Ctrl</HudKbd>
        <HudKbd>Shift</HudKbd>
        <HudKbd>P</HudKbd>
      </HudKbdGroup>
      <div className="flex items-center gap-2">
        <HudKbd>↑</HudKbd>
        <HudKbd>↓</HudKbd>
        <HudKbd>←</HudKbd>
        <HudKbd>→</HudKbd>
      </div>
      <HudKbdGroup>
        <HudKbd>
          <CommandIcon />
        </HudKbd>
        <HudKbd>
          <IconArrowLeft />
        </HudKbd>
        <HudKbd>
          <IconArrowRight />
        </HudKbd>
      </HudKbdGroup>
      <HudKbdGroup>
        <HudKbd>
          <IconArrowLeft />
          Left
        </HudKbd>
        <HudKbd>
          <WavesIcon />
          Voice Enabled
        </HudKbd>
      </HudKbdGroup>
      <HudInputGroup>
        <HudInputGroupInput />
        <HudInputGroupAddon>
          <HudKbd>Space</HudKbd>
        </HudInputGroupAddon>
      </HudInputGroup>
      <HudButtonGroup>
        <HudTooltip>
          <HudTooltipTrigger asChild>
            <HudButton size="sm" variant="outline">
              Save
            </HudButton>
          </HudTooltipTrigger>
          <HudTooltipContent>
            <div className="flex items-center gap-2">
              Save Changes <HudKbd>S</HudKbd>
            </div>
          </HudTooltipContent>
        </HudTooltip>
        <HudTooltip>
          <HudTooltipTrigger asChild>
            <HudButton size="sm" variant="outline">
              Print
            </HudButton>
          </HudTooltipTrigger>
          <HudTooltipContent>
            <div className="flex items-center gap-2">
              Print Document{" "}
              <HudKbdGroup>
                <HudKbd>Ctrl</HudKbd>
                <HudKbd>P</HudKbd>
              </HudKbdGroup>
            </div>
          </HudTooltipContent>
        </HudTooltip>
      </HudButtonGroup>
      <HudKbd>
        <samp>File</samp>
      </HudKbd>
    </div>
  )
}