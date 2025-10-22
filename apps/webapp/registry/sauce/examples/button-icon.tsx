import { ChevronRightIcon } from "lucide-react"

import { HudButton } from "@/registry/sauce/ui/hud-button"

export default function ButtonIcon() {
  return (
    <HudButton
      variant="secondary"
      size="icon"
      className="text-foreground-secondary size-8 font-mono text-xs tracking-[-0.03em]"
    >
      <ChevronRightIcon />
    </HudButton>
  )
}
