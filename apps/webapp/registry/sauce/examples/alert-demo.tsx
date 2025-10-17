import { AlertCircleIcon, CheckCircle2Icon, PopcornIcon } from "lucide-react"

import {
  HudAlert,
  HudAlertDescription,
  HudAlertTitle,
} from "@/registry/sauce/ui/hud-alert"

export default function AlertDemo() {
  return (
    <div className="grid w-full max-w-xl items-start gap-4">
      <HudAlert>
        <CheckCircle2Icon />
        <HudAlertTitle>Success! Your changes have been saved</HudAlertTitle>
        <HudAlertDescription>
          This is an alert with icon, title and description.
        </HudAlertDescription>
      </HudAlert>
      <HudAlert>
        <PopcornIcon />
        <HudAlertTitle>
          This HudAlert has a title and an icon. No description.
        </HudAlertTitle>
      </HudAlert>
      <HudAlert variant="destructive">
        <AlertCircleIcon />
        <HudAlertTitle>Unable to process your payment.</HudAlertTitle>
        <HudAlertDescription>
          <p>Please verify your billing information and try again.</p>
          <ul className="list-inside list-disc text-sm">
            <li>Check your card details</li>
            <li>Ensure sufficient funds</li>
            <li>Verify billing address</li>
          </ul>
        </HudAlertDescription>
      </HudAlert>
    </div>
  )
}
