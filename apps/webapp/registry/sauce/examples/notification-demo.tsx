import { AlertTriangle, CheckCircle, Info, XCircle } from "lucide-react"

import { HudNotification } from "@/registry/sauce/ui/hud-notification"

export default function NotificationDemo() {
  return (
    <div className="flex flex-col gap-4">
      <HudNotification
        title="Info"
        description="This is an informational notification."
        variant="default"
        icon={<Info className="h-4 w-4" />}
      />
      <HudNotification
        title="Success"
        description="Operation completed successfully."
        variant="success"
        icon={<CheckCircle className="h-4 w-4" />}
      />
      <HudNotification
        title="Warning"
        description="Please review your settings."
        variant="warning"
        icon={<AlertTriangle className="h-4 w-4" />}
      />
      <HudNotification
        title="Error"
        description="Something went wrong. Please try again."
        variant="error"
        icon={<XCircle className="h-4 w-4" />}
      />
    </div>
  )
}
