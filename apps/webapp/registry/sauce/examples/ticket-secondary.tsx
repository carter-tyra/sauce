import { Package } from "lucide-react"

import { HudTicket } from "@/registry/sauce/ui/hud-ticket"

export default function TicketSecondaryDemo() {
  return (
    <HudTicket
      variant="secondary"
      title="BASIC BUNDLE"
      price="US $19.99"
      subtitle="STARTER PACK"
      icon={<Package className="h-5 w-5" />}
    />
  )
}
