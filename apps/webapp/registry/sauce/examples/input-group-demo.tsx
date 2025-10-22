import { DollarSign, Search, Send } from "lucide-react"

import {
  HudInputGroup,
  HudInputGroupAddon,
  HudInputGroupButton,
  HudInputGroupInput,
  HudInputGroupText,
} from "@/registry/sauce/ui/hud-input-group"

export default function InputGroupDemo() {
  return (
    <div className="flex flex-col gap-4">
      <HudInputGroup>
        <HudInputGroupAddon align="inline-start">
          <Search className="h-4 w-4" />
        </HudInputGroupAddon>
        <HudInputGroupInput placeholder="Search..." />
      </HudInputGroup>

      <HudInputGroup>
        <HudInputGroupAddon align="inline-start">
          <HudInputGroupText>https://</HudInputGroupText>
        </HudInputGroupAddon>
        <HudInputGroupInput placeholder="example.com" />
      </HudInputGroup>

      <HudInputGroup>
        <HudInputGroupAddon align="inline-start">
          <DollarSign className="h-4 w-4" />
        </HudInputGroupAddon>
        <HudInputGroupInput placeholder="0.00" type="number" />
        <HudInputGroupAddon align="inline-end">
          <HudInputGroupText>USD</HudInputGroupText>
        </HudInputGroupAddon>
      </HudInputGroup>

      <HudInputGroup>
        <HudInputGroupInput placeholder="Enter message..." />
        <HudInputGroupAddon align="inline-end">
          <HudInputGroupButton>
            <Send className="h-4 w-4" />
          </HudInputGroupButton>
        </HudInputGroupAddon>
      </HudInputGroup>
    </div>
  )
}
