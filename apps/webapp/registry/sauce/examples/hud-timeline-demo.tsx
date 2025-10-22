import {
  HudTimeline,
  type HudTimelineEvent,
} from "@/registry/sauce/ui/hud-timeline"

export default function HudTimelineDemo() {
  const events: HudTimelineEvent[] = [
    { date: "Jan", intensity: 0.3 },
    { date: "Feb", intensity: 0.5 },
    { date: "Mar", intensity: 0.8 },
    { date: "Apr", intensity: 0.6 },
    { date: "May", intensity: 0.9 },
    { date: "Jun", intensity: 0.7 },
    { date: "Jul", intensity: 0.4 },
    { date: "Aug", intensity: 0.6 },
    { date: "Sep", intensity: 0.8 },
    { date: "Oct", intensity: 0.5 },
    { date: "Nov", intensity: 0.7 },
    { date: "Dec", intensity: 0.9 },
  ]

  return (
    <div className="rounded-lg border p-8">
      <HudTimeline events={events} height={100} />
    </div>
  )
}
