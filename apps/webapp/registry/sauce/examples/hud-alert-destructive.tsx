import { AlertCircle } from "lucide-react"

import {
  HudAlert,
  HudAlertDescription,
  HudAlertTitle,
} from "@/registry/sauce/ui/hud-alert"

export default function HudAlertDestructive() {
  return (
    <HudAlert variant="destructive">
      <AlertCircle className="size-4" />
      <HudAlertTitle>Error</HudAlertTitle>
      <HudAlertDescription>
        Your session has expired. Please log in again.
      </HudAlertDescription>
    </HudAlert>
  )
}
