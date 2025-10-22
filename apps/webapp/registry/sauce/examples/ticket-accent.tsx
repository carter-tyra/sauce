import { Sparkles } from "lucide-react"

import { HudTicket } from "@/registry/sauce/ui/hud-ticket"

export default function TicketAccentDemo() {
  return (
    <HudTicket
      variant="accent"
      title="SPECIAL EDITION"
      price="US $49.99"
      subtitle="LIMITED TIME"
      icon={<Sparkles className="h-5 w-5" />}
    />
  )
}
