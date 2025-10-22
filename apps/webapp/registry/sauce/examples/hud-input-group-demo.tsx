import { Search } from "lucide-react"

import {
  HudInputGroup,
  HudInputGroupAddon,
  HudInputGroupInput,
  HudInputGroupText,
} from "@/registry/sauce/ui/hud-input-group"

export default function HudInputGroupDemo() {
  return (
    <HudInputGroup>
      <HudInputGroupAddon>
        <HudInputGroupText>
          <Search />
        </HudInputGroupText>
      </HudInputGroupAddon>
      <HudInputGroupInput placeholder="Search..." />
    </HudInputGroup>
  )
}
