import { Terminal } from "lucide-react"

import {
  HudAlert,
  HudAlertDescription,
  HudAlertTitle,
} from "@/registry/sauce/ui/hud-alert"

export default function HudAlertDemo() {
  return (
    <HudAlert>
      <Terminal className="size-4" />
      <HudAlertTitle>Heads up!</HudAlertTitle>
      <HudAlertDescription>
        You can add components to your app using the cli.
      </HudAlertDescription>
    </HudAlert>
  )
}
