import { HudTimeline, HudTimelineEvent } from "@/registry/sauce/ui/hud-timeline"

const events: HudTimelineEvent[] = [
  {
    date: "2024-01-15",
    intensity: 0.5,
  },
  {
    date: "2024-02-01",
    intensity: 0.7,
  },
  {
    date: "2024-02-20",
    intensity: 0.9,
  },
  {
    date: "2024-03-01",
    intensity: 0.3,
  },
]

export default function TimelineDemo() {
  return <HudTimeline events={events} />
}
