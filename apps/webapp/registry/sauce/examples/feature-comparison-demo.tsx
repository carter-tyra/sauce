import { HudFeatureComparison } from "@/registry/sauce/ui/hud-feature-comparison"

const features = [
  { name: "API Access", category: "Features" },
  { name: "Storage", category: "Resources" },
  { name: "Support", category: "Support" },
  { name: "Custom Domain", category: "Features" },
  { name: "Analytics", category: "Features" },
]

const items = [
  {
    name: "Free",
    description: "For individuals",
    features: {
      "API Access": "Limited",
      Storage: "1 GB",
      Support: false,
      "Custom Domain": false,
      Analytics: false,
    },
  },
  {
    name: "Pro",
    description: "For professionals",
    highlighted: true,
    features: {
      "API Access": "Full",
      Storage: "10 GB",
      Support: true,
      "Custom Domain": true,
      Analytics: "Basic",
    },
  },
  {
    name: "Enterprise",
    description: "For organizations",
    features: {
      "API Access": "Full",
      Storage: "Unlimited",
      Support: true,
      "Custom Domain": true,
      Analytics: "Advanced",
    },
  },
]

export default function FeatureComparisonDemo() {
  return <HudFeatureComparison features={features} items={items} />
}
