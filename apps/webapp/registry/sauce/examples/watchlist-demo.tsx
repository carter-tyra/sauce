import { HudWatchlist, WatchlistItem } from "@/registry/sauce/ui/hud-watchlist"

const items: WatchlistItem[] = [
  {
    id: "1",
    symbol: "BTC/USD",
    name: "Bitcoin",
    price: 49235.67,
    change: 2.61,
    changePercent: 2.61,
    volume: 1000000,
  },
  {
    id: "2",
    symbol: "ETH/USD",
    name: "Ethereum",
    price: 2345.89,
    change: -1.89,
    changePercent: -1.89,
    volume: 1000000,
  },
  {
    id: "3",
    symbol: "SOL/USD",
    name: "Solana",
    price: 98.45,
    change: 3.37,
    changePercent: 3.37,
    volume: 1000000,
  },
]

export default function WatchlistDemo() {
  return (
    <HudWatchlist
      items={items}
      onItemClick={(item) => console.log("Clicked:", item)}
    />
  )
}
