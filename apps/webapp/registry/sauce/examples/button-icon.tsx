import { ChevronRightIcon } from "lucide-react"

import { HudButton } from "@/registry/sauce/ui/hud-button"

export default function ButtonIcon() {
  return (
    <HudButton variant="secondary" size="icon" className="size-8">
      <ChevronRightIcon />
    </HudButton>
  )
}
