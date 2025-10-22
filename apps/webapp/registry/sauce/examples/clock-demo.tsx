import { HudClock } from "@/registry/sauce/ui/hud-clock"

export default function ClockDemo() {
  return (
    <div className="flex flex-wrap gap-4">
      <HudClock label="Local Time" />
      <HudClock timezone="America/New_York" label="New York" />
      <HudClock timezone="Europe/London" label="London" twelveHour={true} />
      <HudClock
        timezone="Asia/Tokyo"
        label="Tokyo"
        showSeconds={true}
        glow={true}
      />
    </div>
  )
}
