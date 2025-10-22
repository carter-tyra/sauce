import { Zap } from "lucide-react"

import { HudTicket } from "@/registry/sauce/ui/hud-ticket"

export default function TicketCyanDemo() {
  return (
    <HudTicket
      variant="cyan"
      title="ENERGY BOOST"
      price="US $29.99"
      subtitle="POWER UP"
      icon={<Zap className="h-5 w-5" />}
    />
  )
}
