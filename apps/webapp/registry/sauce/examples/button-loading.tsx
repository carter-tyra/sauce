import { Loader2Icon } from "lucide-react"

import { HudButton } from "@/registry/sauce/ui/hud-button"

export default function ButtonLoading() {
  return (
    <HudButton
      size="sm"
      disabled
      className="font-mono text-xs tracking-[-0.03em]"
    >
      <Loader2Icon className="text-foreground-secondary animate-spin" />
      Please wait
    </HudButton>
  )
}
