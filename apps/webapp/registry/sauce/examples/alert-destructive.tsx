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
      <HudAlertTitle className="text-destructive font-mono text-xs tracking-[-0.03em]">
        Error
      </HudAlertTitle>
      <HudAlertDescription>
        <p className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
          Your session has expired. Please log in again.
        </p>
      </HudAlertDescription>
    </HudAlert>
  )
}
