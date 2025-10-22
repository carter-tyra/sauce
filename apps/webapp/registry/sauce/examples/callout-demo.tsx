import { Info } from "lucide-react"

import { HudCallout } from "@/registry/sauce/ui/hud-callout"

export default function CalloutDemo() {
  return (
    <div className="flex flex-col gap-4">
      <HudCallout
        variant="line"
        label="System Status"
        value="ONLINE"
        position="left"
      />
      <HudCallout variant="box" label="CPU" value="45%" sublabel="Load" />
      <HudCallout
        variant="banner"
        label="Important"
        value="Please review the latest updates"
        icon={<Info className="h-4 w-4" />}
      />
      <HudCallout
        variant="data"
        label="Temperature"
        value="72°F"
        sublabel="Room A"
      />
      <HudCallout variant="circular" label="Progress" value="85" />
      <HudCallout variant="progress" label="Upload" value="65" progress={65} />
    </div>
  )
}
