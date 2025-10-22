import { Download } from "lucide-react"

import { HudTicket } from "@/registry/sauce/ui/hud-ticket"

export default function TicketDemo() {
  return (
    <HudTicket
      title="VECTOR FILES"
      price="US $34.50"
      subtitle="DOWNLOAD DIGITAL"
      icon={<Download className="h-5 w-5" />}
    />
  )
}
