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
        <HudAlertTitle className="text-primary/90 font-mono text-sm tracking-[-0.03em]">
          Success! Your changes have been saved
        </HudAlertTitle>
        <HudAlertDescription className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
          This is an alert with icon, title and description.
        </HudAlertDescription>
      </HudAlert>
      <HudAlert>
        <PopcornIcon />
        <HudAlertTitle className="text-primary/90 font-mono text-sm tracking-[-0.03em]">
          This HudAlert has a title and an icon. No description.
        </HudAlertTitle>
      </HudAlert>
      <HudAlert variant="destructive">
        <AlertCircleIcon />
        <HudAlertTitle className="text-primary/90 font-mono text-sm tracking-[-0.03em]">
          Unable to process your payment.
        </HudAlertTitle>
        <HudAlertDescription>
          <p className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
            Please verify your billing information and try again.
          </p>
          <ul className="text-foreground-secondary list-inside list-disc font-mono text-xs tracking-[-0.03em]">
            <li>Check your card details</li>
            <li>Ensure sufficient funds</li>
            <li>Verify billing address</li>
          </ul>
        </HudAlertDescription>
      </HudAlert>
    </div>
  )
}
