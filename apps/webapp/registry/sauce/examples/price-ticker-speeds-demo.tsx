import { HudPriceTicker } from "@/registry/sauce/ui/hud-price-ticker"

const items = [
  {
    symbol: "BTC",
    name: "Bitcoin",
    price: 49235.67,
    change: 1250.43,
    changePercent: 2.61,
  },
  {
    symbol: "ETH",
    name: "Ethereum",
    price: 2345.89,
    change: -45.23,
    changePercent: -1.89,
  },
  {
    symbol: "SOL",
    name: "Solana",
    price: 98.45,
    change: 3.21,
    changePercent: 3.37,
  },
]

export default function PriceTickerSpeedsDemo() {
  return (
    <div className="flex flex-col gap-6">
      <div className="space-y-2">
        <h4 className="text-muted-foreground font-mono text-xs uppercase">
          Slow Speed
        </h4>
        <HudPriceTicker items={items} speed="slow" pauseOnHover />
      </div>
      <div className="space-y-2">
        <h4 className="text-muted-foreground font-mono text-xs uppercase">
          Normal Speed
        </h4>
        <HudPriceTicker items={items} speed="normal" pauseOnHover />
      </div>
      <div className="space-y-2">
        <h4 className="text-muted-foreground font-mono text-xs uppercase">
          Fast Speed
        </h4>
        <HudPriceTicker items={items} speed="fast" pauseOnHover />
      </div>
      <div className="space-y-2">
        <h4 className="text-muted-foreground font-mono text-xs uppercase">
          With Glow
        </h4>
        <HudPriceTicker items={items} speed="normal" glow />
      </div>
    </div>
  )
}
