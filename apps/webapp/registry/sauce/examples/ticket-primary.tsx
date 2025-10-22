import { Star } from "lucide-react"

import { HudTicket } from "@/registry/sauce/ui/hud-ticket"

export default function TicketPrimaryDemo() {
  return (
    <HudTicket
      variant="primary"
      title="PREMIUM ACCESS"
      price="US $99.99"
      subtitle="EXCLUSIVE TIER"
      icon={<Star className="h-5 w-5" />}
    />
  )
}
