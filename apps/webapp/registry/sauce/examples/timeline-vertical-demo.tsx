import { HudTimelineVertical } from "@/registry/sauce/ui/hud-timeline-vertical"

const events = [
  {
    id: "1",
    title: "System Initialized",
    description: "All systems operational",
    timestamp: "10:00 AM",
  },
  {
    id: "2",
    title: "User Login",
    description: "User authentication successful",
    timestamp: "10:15 AM",
  },
  {
    id: "3",
    title: "Data Sync",
    description: "Synchronized 1,234 records",
    timestamp: "10:30 AM",
  },
  {
    id: "4",
    title: "Report Generated",
    description: "Monthly report created",
    timestamp: "10:45 AM",
  },
]

export default function TimelineVerticalDemo() {
  return <HudTimelineVertical events={events} />
}
