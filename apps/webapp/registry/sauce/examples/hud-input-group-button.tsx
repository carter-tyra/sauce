import { Send } from "lucide-react"

import {
  HudInputGroup,
  HudInputGroupAddon,
  HudInputGroupButton,
  HudInputGroupInput,
} from "@/registry/sauce/ui/hud-input-group"

export default function HudInputGroupButton() {
  return (
    <HudInputGroup>
      <HudInputGroupInput placeholder="Type a message..." />
      <HudInputGroupAddon align="inline-end">
        <HudInputGroupButton size="icon-xs">
          <Send />
        </HudInputGroupButton>
      </HudInputGroupAddon>
    </HudInputGroup>
  )
}
