import { HudComparePanel } from "@/registry/sauce/ui/hud-compare-panel"

const left = {
  title: "Basic Plan",
  subtitle: "For individuals",
  value: "$9/month",
  badges: [{ label: "Popular", variant: "default" as const }],
  description: "Perfect for getting started",
}

const right = {
  title: "Pro Plan",
  subtitle: "For teams",
  value: "$29/month",
  badges: [{ label: "Best Value", variant: "success" as const }],
  description: "Advanced features for professionals",
}

const metrics = [
  {
    id: "1",
    label: "Projects",
    left: "5",
    right: "Unlimited",
    emphasis: "right" as const,
  },
  {
    id: "2",
    label: "Storage",
    left: "1 GB",
    right: "10 GB",
    emphasis: "right" as const,
  },
  {
    id: "3",
    label: "Support",
    left: "Email",
    right: "24/7",
    emphasis: "right" as const,
  },
  {
    id: "4",
    label: "Team Members",
    left: "1",
    right: "10",
    emphasis: "right" as const,
  },
]

export default function ComparePanelDemo() {
  return (
    <HudComparePanel
      title="Compare Plans"
      description="Choose the right plan for your needs"
      left={left}
      right={right}
      metrics={metrics}
      mode="horizontal"
      dividerLabel="VS"
    />
  )
}
