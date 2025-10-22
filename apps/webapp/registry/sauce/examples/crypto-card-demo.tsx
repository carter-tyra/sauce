"use client"

import { Bitcoin, TrendingUp } from "lucide-react"

import { HudCryptoCard } from "@/registry/sauce/ui/hud-crypto-card"

export default function CryptoCardDemo() {
  const sparklineData = [42000, 43500, 42800, 44200, 43900, 45000, 44500, 45800]

  return (
    <div className="grid w-full max-w-4xl grid-cols-1 gap-4 md:grid-cols-2">
      <HudCryptoCard
        symbol="BTC"
        name="Bitcoin"
        price={45000}
        change={1250}
        changePercent={2.85}
        volume={28000000000}
        marketCap={850000000000}
        sparklineData={sparklineData}
        icon={<Bitcoin className="h-8 w-8" />}
        corners={true}
        glow={true}
        interactive={true}
      />
      <HudCryptoCard
        symbol="ETH"
        name="Ethereum"
        price={2800}
        change={-45}
        changePercent={-1.58}
        volume={15000000000}
        marketCap={336000000000}
        sparklineData={[2900, 2850, 2820, 2780, 2800]}
        icon={<TrendingUp className="h-8 w-8" />}
        corners={true}
        interactive={true}
      />
    </div>
  )
}
