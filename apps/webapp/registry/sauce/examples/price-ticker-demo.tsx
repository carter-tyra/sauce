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
  {
    symbol: "ADA",
    name: "Cardano",
    price: 0.52,
    change: 0.02,
    changePercent: 4.0,
  },
  {
    symbol: "DOT",
    name: "Polkadot",
    price: 7.23,
    change: -0.15,
    changePercent: -2.03,
  },
]

export default function PriceTickerDemo() {
  return (
    <div className="flex flex-col gap-4">
      <HudPriceTicker items={items} speed="slow" pauseOnHover />
      <HudPriceTicker items={items} speed="normal" glow />
    </div>
  )
}
