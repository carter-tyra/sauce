import { HudPortfolioSummary } from "@/registry/sauce/ui/hud-portfolio-summary"

const holdings = [
  {
    symbol: "BTC",
    name: "Bitcoin",
    amount: 0.5,
    value: 24617.84,
    change: 625.22,
    changePercent: 2.61,
    allocation: 45.2,
  },
  {
    symbol: "ETH",
    name: "Ethereum",
    amount: 10,
    value: 23458.9,
    change: -452.3,
    changePercent: -1.89,
    allocation: 43.0,
  },
  {
    symbol: "SOL",
    name: "Solana",
    amount: 100,
    value: 9845.0,
    change: 321.0,
    changePercent: 3.37,
    allocation: 11.8,
  },
]

export default function PortfolioSummaryDemo() {
  return (
    <HudPortfolioSummary
      totalValue={57921.74}
      totalChange={493.92}
      totalChangePercent={0.86}
      holdings={holdings}
      showAllocation
      corners
      glow
    />
  )
}
