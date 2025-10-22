import { HudOrderBook } from "@/registry/sauce/ui/hud-order-book"

const bids = [
  { price: 49200, amount: 0.245, total: 12.054 },
  { price: 49190, amount: 0.532, total: 26.161 },
  { price: 49180, amount: 1.243, total: 61.137 },
  { price: 49170, amount: 0.876, total: 43.073 },
  { price: 49160, amount: 0.654, total: 32.147 },
]

const asks = [
  { price: 49210, amount: 0.342, total: 16.834 },
  { price: 49220, amount: 0.567, total: 27.908 },
  { price: 49230, amount: 0.891, total: 43.866 },
  { price: 49240, amount: 1.234, total: 60.762 },
  { price: 49250, amount: 0.432, total: 21.276 },
]

export default function OrderBookDemo() {
  return (
    <HudOrderBook
      bids={bids}
      asks={asks}
      currentPrice={49205}
      maxDepth={10}
      corners
      className="h-96 w-96 text-xs"
    />
  )
}
