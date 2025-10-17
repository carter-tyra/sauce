"use client"

import * as React from "react"
import { AudioLinesIcon, PlusIcon } from "lucide-react"

import { HudButton } from "@/registry/sauce/ui/hud-button"
import { HudButtonGroup } from "@/registry/sauce/ui/hud-button-group"
import {
  HudInputGroup,
  HudInputGroupAddon,
  HudInputGroupButton,
  HudInputGroupInput,
} from "@/registry/sauce/ui/hud-input-group"
import {
  HudTooltip,
  HudTooltipContent,
  HudTooltipTrigger,
} from "@/registry/sauce/ui/hud-tooltip"

export function ButtonGroupInputGroup() {
  const [voiceEnabled, setVoiceEnabled] = React.useState(false)
  return (
    <HudButtonGroup className="[--radius:9999rem]">
      <HudButtonGroup>
        <HudButton variant="outline" size="icon" aria-label="Add">
          <PlusIcon />
        </HudButton>
      </HudButtonGroup>
      <HudButtonGroup className="flex-1">
        <HudInputGroup>
          <HudInputGroupInput
            placeholder={
              voiceEnabled ? "Record and send audio..." : "Send a message..."
            }
            disabled={voiceEnabled}
          />
          <HudInputGroupAddon align="inline-end">
            <HudTooltip>
              <HudTooltipTrigger asChild>
                <HudInputGroupButton
                  onClick={() => setVoiceEnabled(!voiceEnabled)}
                  data-active={voiceEnabled}
                  className="data-[active=true]:bg-primary data-[active=true]:text-primary-foreground"
                  aria-pressed={voiceEnabled}
                  size="icon-xs"
                  aria-label="Voice Mode"
                >
                  <AudioLinesIcon />
                </HudInputGroupButton>
              </HudTooltipTrigger>
              <HudTooltipContent>Voice Mode</HudTooltipContent>
            </HudTooltip>
          </HudInputGroupAddon>
        </HudInputGroup>
      </HudButtonGroup>
    </HudButtonGroup>
  )
}