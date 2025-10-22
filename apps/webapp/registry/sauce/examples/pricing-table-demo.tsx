import { HudPricingTable } from "@/registry/sauce/ui/hud-pricing-table"

const plans = [
  {
    name: "Basic",
    description: "Perfect for getting started",
    price: { amount: 9, currency: "$", period: "/month" },
    features: [
      { name: "5 Projects", included: true },
      { name: "Basic Support", included: true },
      { name: "1 GB Storage", included: true },
      { name: "Advanced Features", included: false },
    ],
    cta: { label: "Get Started", onClick: () => console.log("Basic") },
  },
  {
    name: "Pro",
    description: "For professional use",
    price: { amount: 29, currency: "$", period: "/month" },
    badge: "Popular",
    features: [
      { name: "Unlimited Projects", included: true },
      { name: "Priority Support", included: true },
      { name: "10 GB Storage", included: true },
      { name: "Advanced Features", included: true },
    ],
    cta: { label: "Get Started", onClick: () => console.log("Pro") },
    highlighted: true,
  },
  {
    name: "Enterprise",
    description: "For large organizations",
    price: { amount: "Custom", currency: "", period: "" },
    features: [
      { name: "Unlimited Everything", included: true },
      { name: "24/7 Support", included: true },
      { name: "Unlimited Storage", included: true },
      { name: "Custom Integrations", included: true },
    ],
    cta: { label: "Contact Sales", onClick: () => console.log("Enterprise") },
  },
]

export default function PricingTableDemo() {
  return <HudPricingTable plans={plans} columns={3} />
}
