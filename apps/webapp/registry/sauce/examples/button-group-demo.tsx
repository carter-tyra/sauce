import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Bold,
  Italic,
  Underline,
} from "lucide-react"

import { HudButton } from "@/registry/sauce/ui/hud-button"
import {
  HudButtonGroup,
  HudButtonGroupSeparator,
  HudButtonGroupText,
} from "@/registry/sauce/ui/hud-button-group"

export default function ButtonGroupDemo() {
  return (
    <div className="flex flex-col gap-4">
      <HudButtonGroup>
        <HudButton variant="outline" size="sm" className="font-mono text-xs">
          <AlignLeft className="h-4 w-4" />
        </HudButton>
        <HudButton variant="outline" size="sm" className="font-mono text-xs">
          <AlignCenter className="h-4 w-4" />
        </HudButton>
        <HudButton variant="outline" size="sm" className="font-mono text-xs">
          <AlignRight className="h-4 w-4" />
        </HudButton>
      </HudButtonGroup>

      <HudButtonGroup>
        <HudButton variant="outline" size="sm" className="font-mono text-xs">
          <Bold className="h-4 w-4" />
        </HudButton>
        <HudButtonGroupSeparator />
        <HudButton variant="outline" size="sm" className="font-mono text-xs">
          <Italic className="h-4 w-4" />
        </HudButton>
        <HudButtonGroupSeparator />
        <HudButton variant="outline" size="sm" className="font-mono text-xs">
          <Underline className="h-4 w-4" />
        </HudButton>
      </HudButtonGroup>

      <HudButtonGroup>
        <HudButtonGroupText>Format:</HudButtonGroupText>
        <HudButton variant="outline" size="sm" className="font-mono text-xs">
          Plain
        </HudButton>
        <HudButton variant="outline" size="sm" className="font-mono text-xs">
          Code
        </HudButton>
        <HudButton variant="outline" size="sm" className="font-mono text-xs">
          Quote
        </HudButton>
      </HudButtonGroup>
    </div>
  )
}
