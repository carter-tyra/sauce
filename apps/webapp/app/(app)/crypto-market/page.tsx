"use client"

import { useState } from "react"
import { HudContainer } from "@/registry/sauce/ui/hud-container"
import { HudPriceTicker } from "@/registry/sauce/ui/hud-price-ticker"
import { HudCryptoCard } from "@/registry/sauce/ui/hud-crypto-card"
import { HudPortfolioSummary } from "@/registry/sauce/ui/hud-portfolio-summary"
import { HudOrderBook } from "@/registry/sauce/ui/hud-order-book"
import { HudWatchlist } from "@/registry/sauce/ui/hud-watchlist"
import { Bitcoin, Coins, DollarSign, TrendingUp } from "lucide-react"

// Mock data
const tickerItems = [
  { symbol: "BTC", name: "Bitcoin", price: 45234.56, change: 1234.56, changePercent: 2.8 },
  { symbol: "ETH", name: "Ethereum", price: 2345.67, change: -45.23, changePercent: -1.9 },
  { symbol: "SOL", name: "Solana", price: 98.45, change: 5.67, changePercent: 6.1 },
  { symbol: "ADA", name: "Cardano", price: 0.45, change: 0.02, changePercent: 4.7 },
  { symbol: "DOGE", name: "Dogecoin", price: 0.08, change: -0.01, changePercent: -11.1 },
  { symbol: "XRP", name: "Ripple", price: 0.52, change: 0.03, changePercent: 6.1 },
]

const cryptoCards = [
  {
    symbol: "BTC",
    name: "Bitcoin",
    price: 45234.56,
    change: 1234.56,
    changePercent: 2.8,
    volume: 28500000000,
    marketCap: 885000000000,
    sparklineData: [43000, 43500, 44000, 43800, 44500, 45000, 45234],
    icon: <Bitcoin className="h-8 w-8 text-orange-500" />,
  },
  {
    symbol: "ETH",
    name: "Ethereum",
    price: 2345.67,
    change: -45.23,
    changePercent: -1.9,
    volume: 15200000000,
    marketCap: 282000000000,
    sparklineData: [2400, 2380, 2360, 2340, 2350, 2360, 2345],
    icon: <Coins className="h-8 w-8 text-blue-500" />,
  },
  {
    symbol: "SOL",
    name: "Solana",
    price: 98.45,
    change: 5.67,
    changePercent: 6.1,
    volume: 1800000000,
    marketCap: 42000000000,
    sparklineData: [92, 93, 95, 94, 96, 97, 98],
    icon: <TrendingUp className="h-8 w-8 text-purple-500" />,
  },
  {
    symbol: "USDT",
    name: "Tether",
    price: 1.0,
    change: 0.0,
    changePercent: 0.0,
    volume: 45000000000,
    marketCap: 95000000000,
    sparklineData: [1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0],
    icon: <DollarSign className="h-8 w-8 text-green-500" />,
  },
]

const portfolioData = {
  totalValue: 125430.45,
  totalChange: 3245.67,
  totalChangePercent: 2.65,
  holdings: [
    {
      symbol: "BTC",
      name: "Bitcoin",
      amount: 1.5,
      value: 67851.84,
      change: 1851.84,
      changePercent: 2.8,
      allocation: 54.1,
    },
    {
      symbol: "ETH",
      name: "Ethereum",
      amount: 15.0,
      value: 35185.05,
      change: -678.45,
      changePercent: -1.9,
      allocation: 28.1,
    },
    {
      symbol: "SOL",
      name: "Solana",
      amount: 200.0,
      value: 19690.0,
      change: 1134.0,
      changePercent: 6.1,
      allocation: 15.7,
    },
    {
      symbol: "ADA",
      name: "Cardano",
      amount: 5000.0,
      value: 2250.0,
      change: 105.0,
      changePercent: 4.7,
      allocation: 1.8,
    },
  ],
}

const orderBookData = {
  currentPrice: 45234.56,
  bids: [
    { price: 45230.0, amount: 0.5234, total: 23.6543 },
    { price: 45225.0, amount: 1.2345, total: 55.8234 },
    { price: 45220.0, amount: 0.8765, total: 39.6234 },
    { price: 45215.0, amount: 2.3456, total: 106.0234 },
    { price: 45210.0, amount: 0.4567, total: 20.6456 },
    { price: 45205.0, amount: 1.789, total: 80.8567 },
    { price: 45200.0, amount: 0.9876, total: 44.6456 },
    { price: 45195.0, amount: 1.5432, total: 69.7456 },
  ],
  asks: [
    { price: 45235.0, amount: 0.6543, total: 29.6012 },
    { price: 45240.0, amount: 1.4567, total: 65.9012 },
    { price: 45245.0, amount: 0.789, total: 35.7012 },
    { price: 45250.0, amount: 2.1234, total: 96.0567 },
    { price: 45255.0, amount: 0.5678, total: 25.7012 },
    { price: 45260.0, amount: 1.8901, total: 85.5567 },
    { price: 45265.0, amount: 0.8765, total: 39.6789 },
    { price: 45270.0, amount: 1.6543, total: 74.9012 },
  ],
}

const watchlistItems = [
  {
    id: "1",
    symbol: "BTC",
    name: "Bitcoin",
    price: 45234.56,
    change: 1234.56,
    changePercent: 2.8,
    volume: 28500000000,
    isFavorite: true,
  },
  {
    id: "2",
    symbol: "ETH",
    name: "Ethereum",
    price: 2345.67,
    change: -45.23,
    changePercent: -1.9,
    volume: 15200000000,
    isFavorite: true,
  },
  {
    id: "3",
    symbol: "SOL",
    name: "Solana",
    price: 98.45,
    change: 5.67,
    changePercent: 6.1,
    volume: 1800000000,
    isFavorite: false,
  },
  {
    id: "4",
    symbol: "ADA",
    name: "Cardano",
    price: 0.45,
    change: 0.02,
    changePercent: 4.7,
    volume: 450000000,
    isFavorite: false,
  },
  {
    id: "5",
    symbol: "DOGE",
    name: "Dogecoin",
    price: 0.08,
    change: -0.01,
    changePercent: -11.1,
    volume: 320000000,
    isFavorite: false,
  },
]

export default function CryptoMarketPage() {
  const [watchlist, setWatchlist] = useState(watchlistItems)

  const handleToggleFavorite = (id: string) => {
    setWatchlist((prev) => prev.map((item) => (item.id === id ? { ...item, isFavorite: !item.isFavorite } : item)))
  }

  return (
    <div className="min-h-screen bg-hud-bg">
      {/* Price Ticker */}
      <HudPriceTicker items={tickerItems} speed="normal" glow />

      <HudContainer className="py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="font-mono text-3xl font-bold text-hud-text uppercase tracking-wider mb-2">
            Crypto Market Dashboard
          </h1>
          <p className="font-mono text-sm text-hud-text-secondary">
            Real-time cryptocurrency market data and portfolio tracking
          </p>
        </div>

        {/* Crypto Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {cryptoCards.map((crypto) => (
            <HudCryptoCard key={crypto.symbol} {...crypto} corners glow interactive />
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Portfolio Summary */}
          <div className="lg:col-span-2">
            <HudPortfolioSummary {...portfolioData} corners glow showAllocation />
          </div>

          {/* Order Book */}
          <div>
            <HudOrderBook {...orderBookData} corners glow maxDepth={8} />
          </div>
        </div>

        {/* Watchlist */}
        <HudWatchlist
          items={watchlist}
          onToggleFavorite={handleToggleFavorite}
          onItemClick={(item) => console.log("Clicked:", item)}
          corners
          glow
          showVolume
        />
      </HudContainer>
    </div>
  )
}
