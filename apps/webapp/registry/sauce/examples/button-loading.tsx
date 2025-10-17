import { Loader2Icon } from "lucide-react"

import { HudButton } from "@/registry/sauce/ui/hud-button"

export default function ButtonLoading() {
  return (
    <HudButton size="sm" disabled>
      <Loader2Icon className="animate-spin" />
      Please wait
    </HudButton>
  )
}
