import {
  HudOrderBook,
  type OrderBookEntry,
} from "@/registry/sauce/ui/hud-order-book"

export default function HudOrderBookDemo() {
  const bids: OrderBookEntry[] = [
    { price: 45250.5, amount: 0.5432, total: 24588.15 },
    { price: 45249.75, amount: 1.2341, total: 55844.67 },
    { price: 45248.0, amount: 0.8765, total: 39674.92 },
    { price: 45247.25, amount: 2.1234, total: 96052.85 },
    { price: 45246.5, amount: 0.6543, total: 29610.79 },
  ]

  const asks: OrderBookEntry[] = [
    { price: 45251.0, amount: 0.6234, total: 28206.08 },
    { price: 45251.75, amount: 1.4567, total: 65933.25 },
    { price: 45252.5, amount: 0.9876, total: 44685.49 },
    { price: 45253.25, amount: 1.7654, total: 79905.69 },
    { price: 45254.0, amount: 0.4321, total: 19555.27 },
  ]

  return (
    <HudOrderBook
      bids={bids}
      asks={asks}
      currentPrice={45250.75}
      maxDepth={5}
      corners
      glow
    />
  )
}
