import {
  HudPriceTicker,
  type TickerItem,
} from "@/registry/sauce/ui/hud-price-ticker"

export default function HudPriceTickerDemo() {
  const items: TickerItem[] = [
    {
      symbol: "BTC",
      name: "Bitcoin",
      price: 45250.32,
      change: 1250.45,
      changePercent: 2.84,
    },
    {
      symbol: "ETH",
      name: "Ethereum",
      price: 3125.67,
      change: -45.23,
      changePercent: -1.42,
    },
    {
      symbol: "SOL",
      name: "Solana",
      price: 98.45,
      change: 5.67,
      changePercent: 6.11,
    },
    {
      symbol: "ADA",
      name: "Cardano",
      price: 0.52,
      change: 0.03,
      changePercent: 6.12,
    },
    {
      symbol: "AVAX",
      name: "Avalanche",
      price: 35.67,
      change: -2.15,
      changePercent: -5.69,
    },
  ]

  return <HudPriceTicker items={items} speed="normal" glow pauseOnHover />
}
