import { AlertCircleIcon } from "lucide-react"

import {
  HudAlert,
  HudAlertDescription,
  HudAlertTitle,
} from "@/registry/sauce/ui/hud-alert"

export default function AlertDestructive() {
  return (
    <HudAlert variant="destructive">
      <AlertCircleIcon />
      <HudAlertTitle>Error</HudAlertTitle>
      <HudAlertDescription>
        Your session has expired. Please log in again.
      </HudAlertDescription>
    </HudAlert>
  )
}
