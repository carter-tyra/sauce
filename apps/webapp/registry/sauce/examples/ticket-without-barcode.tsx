import { Download } from "lucide-react"

import { HudTicket } from "@/registry/sauce/ui/hud-ticket"

export default function TicketWithoutBarcodeDemo() {
  return (
    <HudTicket
      title="CLEAN DESIGN"
      price="US $24.99"
      subtitle="NO BARCODE"
      barcode={false}
      icon={<Download className="h-5 w-5" />}
    />
  )
}
