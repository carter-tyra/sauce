import { DollarSign, TrendingDown, TrendingUp, Users } from "lucide-react"

import { HudStatCard } from "@/registry/sauce/ui/hud-stat-card"

export default function StatCardDemo() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <HudStatCard
        title="Total Revenue"
        value="$45,231"
        change={{ value: "+20.1%", trend: "up" }}
        icon={<DollarSign className="size-4" />}
        corners
      />
      <HudStatCard
        title="Active Users"
        value="2,350"
        change={{ value: "+180", trend: "up" }}
        icon={<Users className="size-4" />}
        glow
      />
      <HudStatCard
        title="Conversion Rate"
        value="3.24%"
        change={{ value: "-4.3%", trend: "down" }}
        icon={<TrendingDown className="size-4" />}
      />
      <HudStatCard
        title="Growth"
        value="+12.5%"
        icon={<TrendingUp className="size-4" />}
        scanline
      />
    </div>
  )
}
