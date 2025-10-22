import { DollarSign, ShoppingCart, TrendingUp, Users } from "lucide-react"

import { HudStatsGrid } from "@/registry/sauce/ui/hud-stats-grid"

const stats = [
  {
    label: "Total Revenue",
    value: "$45,231",
    change: { value: 20.1, trend: "up" as const },
    icon: <DollarSign className="h-4 w-4" />,
  },
  {
    label: "Active Users",
    value: "2,350",
    change: { value: 180, trend: "up" as const },
    icon: <Users className="h-4 w-4" />,
  },
  {
    label: "Sales",
    value: "1,254",
    change: { value: -4.3, trend: "down" as const },
    icon: <ShoppingCart className="h-4 w-4" />,
  },
  {
    label: "Growth",
    value: "+12.5%",
    icon: <TrendingUp className="h-4 w-4" />,
  },
]

export default function StatsGridDemo() {
  return <HudStatsGrid stats={stats} columns={4} trend />
}
