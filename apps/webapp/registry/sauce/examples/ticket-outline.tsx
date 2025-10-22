import { FileText } from "lucide-react"

import { HudTicket } from "@/registry/sauce/ui/hud-ticket"

export default function TicketOutlineDemo() {
  return (
    <HudTicket
      variant="outline"
      title="DOCUMENT PACK"
      price="US $12.50"
      subtitle="PDF FORMAT"
      icon={<FileText className="h-5 w-5" />}
    />
  )
}
