import { AlertCircle } from "lucide-react"

import { HudTicket } from "@/registry/sauce/ui/hud-ticket"

export default function TicketRedDemo() {
  return (
    <HudTicket
      variant="red"
      title="URGENT PRIORITY"
      price="US $199.99"
      subtitle="IMMEDIATE ACCESS"
      icon={<AlertCircle className="h-5 w-5" />}
    />
  )
}
