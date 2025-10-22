import { Download } from "lucide-react"

import { HudTicket } from "@/registry/sauce/ui/hud-ticket"

export default function TicketSizesDemo() {
  return (
    <div className="flex flex-col items-start gap-4">
      <HudTicket
        size="sm"
        title="SMALL"
        price="$9.99"
        subtitle="COMPACT"
        icon={<Download className="h-4 w-4" />}
      />
      <HudTicket
        size="md"
        title="MEDIUM"
        price="$19.99"
        subtitle="STANDARD"
        icon={<Download className="h-5 w-5" />}
      />
      <HudTicket
        size="lg"
        title="LARGE"
        price="$29.99"
        subtitle="EXPANDED"
        icon={<Download className="h-6 w-6" />}
      />
    </div>
  )
}
