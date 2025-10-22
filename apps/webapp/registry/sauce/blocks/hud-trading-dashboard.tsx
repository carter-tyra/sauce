"use client"

import * as React from "react"
import { Activity, DollarSign, TrendingDown, TrendingUp } from "lucide-react"

import { cn } from "@/lib/utils"
import { HudBadge } from "@/registry/sauce/ui/hud-badge"
import { HudButton } from "@/registry/sauce/ui/hud-button"
import { HudContainer } from "@/registry/sauce/ui/hud-container"
import { HudLineChart } from "@/registry/sauce/ui/hud-line-chart"

export interface HudTradingDashboardProps
  extends React.HTMLAttributes<HTMLDivElement> {
  title?: string
}

export function HudTradingDashboard({
  className,
  title = "TRADING TERMINAL",
  ...props
}: HudTradingDashboardProps) {
  const [btcPrice, setBtcPrice] = React.useState(64234.56)
  const [priceHistory, setPriceHistory] = React.useState<number[]>([])

  React.useEffect(() => {
    const interval = setInterval(() => {
      const change = (Math.random() - 0.5) * 500
      setBtcPrice((prev) => Math.max(60000, Math.min(70000, prev + change)))
      setPriceHistory((prev) => [...prev.slice(-49), btcPrice])
    }, 1000)

    return () => clearInterval(interval)
  }, [btcPrice])

  const assets = [
    {
      symbol: "BTC/USD",
      name: "Bitcoin",
      price: 64234.56,
      change: 5.43,
      volume: "28.4B",
      high: 65100.0,
      low: 63200.0,
    },
    {
      symbol: "ETH/USD",
      name: "Ethereum",
      price: 3456.78,
      change: -2.34,
      volume: "14.2B",
      high: 3512.0,
      low: 3398.0,
    },
    {
      symbol: "SOL/USD",
      name: "Solana",
      price: 142.34,
      change: 8.92,
      volume: "2.1B",
      high: 145.0,
      low: 138.5,
    },
    {
      symbol: "AAPL",
      name: "Apple Inc.",
      price: 178.23,
      change: 1.23,
      volume: "52.3M",
      high: 179.5,
      low: 176.8,
    },
  ]

  const orderBook = {
    bids: [
      { price: 64230.0, amount: 0.5234, total: 33618.42 },
      { price: 64225.5, amount: 1.2341, total: 79276.38 },
      { price: 64220.0, amount: 0.8765, total: 56292.83 },
      { price: 64215.5, amount: 2.1234, total: 136378.92 },
      { price: 64210.0, amount: 0.4567, total: 29322.67 },
    ],
    asks: [
      { price: 64235.0, amount: 0.7891, total: 50684.71 },
      { price: 64240.5, amount: 1.5678, total: 100724.91 },
      { price: 64245.0, amount: 0.3456, total: 22196.27 },
      { price: 64250.5, amount: 1.8901, total: 121446.5 },
      { price: 64255.0, amount: 0.6789, total: 43619.55 },
    ],
  }

  const recentTrades = [
    { time: "14:32:45", price: 64234.56, amount: 0.1234, side: "buy" },
    { time: "14:32:43", price: 64230.12, amount: 0.5678, side: "sell" },
    { time: "14:32:41", price: 64235.89, amount: 0.2345, side: "buy" },
    { time: "14:32:38", price: 64232.45, amount: 0.8901, side: "buy" },
    { time: "14:32:35", price: 64228.67, amount: 0.3456, side: "sell" },
  ]

  const chartData = priceHistory.map((price, i) => ({
    time: `${i}`,
    price,
  }))

  return (
    <div
      className={cn("bg-background min-h-screen p-6 font-mono", className)}
      {...props}
    >
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-foreground text-3xl font-bold tracking-wider uppercase">
            {title}
          </h1>
          <p className="text-foreground/60 text-xs tracking-wider uppercase">
            Real-time market data & execution
          </p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
            <span className="text-foreground/80 text-xs">MARKET OPEN</span>
          </div>
          <div className="text-foreground/60 text-xs">
            {new Date().toLocaleTimeString()}
          </div>
        </div>
      </div>

      {/* Main Grid Layout */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left Column - Market Watch */}
        <div className="space-y-6 lg:col-span-3">
          <HudContainer variant="panel" className="p-4">
            <h3 className="text-foreground mb-4 text-xs font-bold tracking-wider uppercase">
              Market Watch
            </h3>
            <div className="space-y-3">
              {assets.map((asset) => (
                <button
                  key={asset.symbol}
                  className="border-foreground/10 bg-background hover:border-foreground/30 hover:bg-foreground/5 w-full border p-3 text-left transition-colors"
                >
                  <div className="mb-1 flex items-start justify-between">
                    <div>
                      <div className="text-foreground text-xs font-bold">
                        {asset.symbol}
                      </div>
                      <div className="text-foreground/60 text-[10px]">
                        {asset.name}
                      </div>
                    </div>
                    <div
                      className={cn(
                        "flex items-center gap-1 text-xs",
                        asset.change > 0 ? "text-green-500" : "text-red-500"
                      )}
                    >
                      {asset.change > 0 ? (
                        <TrendingUp className="h-3 w-3" />
                      ) : (
                        <TrendingDown className="h-3 w-3" />
                      )}
                      {Math.abs(asset.change)}%
                    </div>
                  </div>
                  <div className="text-foreground text-sm font-bold">
                    ${asset.price.toLocaleString()}
                  </div>
                  <div className="text-foreground/60 mt-1 text-[10px]">
                    Vol: {asset.volume}
                  </div>
                </button>
              ))}
            </div>
          </HudContainer>

          {/* Portfolio */}
          <HudContainer variant="angular" className="p-4">
            <h3 className="text-foreground mb-4 text-xs font-bold tracking-wider uppercase">
              Portfolio Value
            </h3>
            <div className="mb-4">
              <div className="text-foreground text-2xl font-bold">
                $284,532.45
              </div>
              <div className="flex items-center gap-2 text-xs text-green-500">
                <TrendingUp className="h-3 w-3" />
                <span>+12,345.67 (4.53%)</span>
              </div>
            </div>
            <div className="border-foreground/20 space-y-2 border-t pt-4">
              <div className="flex justify-between text-xs">
                <span className="text-foreground/60">24h Change</span>
                <span className="text-green-500">+$8,234.56</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-foreground/60">Total P&L</span>
                <span className="text-foreground">+$45,678.90</span>
              </div>
            </div>
          </HudContainer>
        </div>

        {/* Center Column - Chart & Order Entry */}
        <div className="space-y-6 lg:col-span-6">
          {/* Price Chart */}
          <HudContainer variant="notched" className="p-6">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h3 className="text-foreground text-sm font-bold tracking-wider uppercase">
                  BTC/USD
                </h3>
                <div className="mt-1 flex items-baseline gap-4">
                  <span className="text-foreground text-2xl font-bold">
                    ${btcPrice.toFixed(2)}
                  </span>
                  <span className="flex items-center gap-1 text-sm text-green-500">
                    <TrendingUp className="h-4 w-4" />
                    +5.43%
                  </span>
                </div>
              </div>
              <div className="flex gap-2">
                {["1m", "5m", "15m", "1h", "4h", "1d"].map((interval) => (
                  <button
                    key={interval}
                    className="border-foreground/20 hover:bg-foreground/10 border px-2 py-1 text-[10px] transition-colors"
                  >
                    {interval}
                  </button>
                ))}
              </div>
            </div>
            <HudLineChart
              data={chartData}
              series={[{ key: "price", name: "Price", color: "currentColor" }]}
              xAxisKey="time"
              height={300}
              showGrid={true}
              showAxes={false}
              animated={false}
            />
            <div className="border-foreground/20 mt-4 grid grid-cols-4 gap-4 border-t pt-4">
              <div>
                <div className="text-foreground/60 text-[10px] uppercase">
                  24h High
                </div>
                <div className="text-foreground text-sm font-bold">
                  $65,100.00
                </div>
              </div>
              <div>
                <div className="text-foreground/60 text-[10px] uppercase">
                  24h Low
                </div>
                <div className="text-foreground text-sm font-bold">
                  $63,200.00
                </div>
              </div>
              <div>
                <div className="text-foreground/60 text-[10px] uppercase">
                  24h Volume
                </div>
                <div className="text-foreground text-sm font-bold">28.4B</div>
              </div>
              <div>
                <div className="text-foreground/60 text-[10px] uppercase">
                  Market Cap
                </div>
                <div className="text-foreground text-sm font-bold">1.26T</div>
              </div>
            </div>
          </HudContainer>

          {/* Order Entry */}
          <HudContainer variant="panel" className="p-6">
            <h3 className="text-foreground mb-4 text-xs font-bold tracking-wider uppercase">
              Place Order
            </h3>
            <div className="mb-4 grid grid-cols-3 gap-2">
              <button className="border-foreground/20 bg-foreground/5 border py-2 text-xs font-bold">
                LIMIT
              </button>
              <button className="border-foreground/10 border py-2 text-xs">
                MARKET
              </button>
              <button className="border-foreground/10 border py-2 text-xs">
                STOP
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="text-foreground/60 mb-1 block text-[10px] uppercase">
                  Price (USD)
                </label>
                <input
                  type="text"
                  value="64,234.56"
                  className="border-foreground/20 bg-background text-foreground focus:border-foreground/40 w-full border px-3 py-2 font-mono text-sm outline-none"
                />
              </div>
              <div>
                <label className="text-foreground/60 mb-1 block text-[10px] uppercase">
                  Amount (BTC)
                </label>
                <input
                  type="text"
                  placeholder="0.0000"
                  className="border-foreground/20 bg-background text-foreground focus:border-foreground/40 w-full border px-3 py-2 font-mono text-sm outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <HudButton
                  variant="default"
                  className="w-full bg-green-500 hover:bg-green-600"
                >
                  BUY
                </HudButton>
                <HudButton
                  variant="default"
                  className="w-full bg-red-500 hover:bg-red-600"
                >
                  SELL
                </HudButton>
              </div>
            </div>
          </HudContainer>
        </div>

        {/* Right Column - Order Book & Trades */}
        <div className="space-y-6 lg:col-span-3">
          {/* Order Book */}
          <HudContainer variant="panel" className="p-4">
            <h3 className="text-foreground mb-4 text-xs font-bold tracking-wider uppercase">
              Order Book
            </h3>
            <div className="space-y-1">
              <div className="text-foreground/60 mb-2 grid grid-cols-3 gap-2 text-[9px] uppercase">
                <div>Price (USD)</div>
                <div className="text-right">Amount (BTC)</div>
                <div className="text-right">Total</div>
              </div>
              {/* Asks (Sell orders) */}
              {orderBook.asks.reverse().map((ask, i) => (
                <div
                  key={`ask-${i}`}
                  className="grid grid-cols-3 gap-2 text-[10px] text-red-500"
                >
                  <div>{ask.price.toFixed(2)}</div>
                  <div className="text-foreground/80 text-right">
                    {ask.amount.toFixed(4)}
                  </div>
                  <div className="text-foreground/60 text-right">
                    {ask.total.toFixed(2)}
                  </div>
                </div>
              ))}
              {/* Spread */}
              <div className="border-foreground/20 my-2 border-y py-2 text-center">
                <div className="text-foreground text-xs font-bold">
                  ${btcPrice.toFixed(2)}
                </div>
                <div className="text-foreground/60 text-[9px]">
                  Spread: $5.00
                </div>
              </div>
              {/* Bids (Buy orders) */}
              {orderBook.bids.map((bid, i) => (
                <div
                  key={`bid-${i}`}
                  className="grid grid-cols-3 gap-2 text-[10px] text-green-500"
                >
                  <div>{bid.price.toFixed(2)}</div>
                  <div className="text-foreground/80 text-right">
                    {bid.amount.toFixed(4)}
                  </div>
                  <div className="text-foreground/60 text-right">
                    {bid.total.toFixed(2)}
                  </div>
                </div>
              ))}
            </div>
          </HudContainer>

          {/* Recent Trades */}
          <HudContainer variant="angular" className="p-4">
            <h3 className="text-foreground mb-4 text-xs font-bold tracking-wider uppercase">
              Recent Trades
            </h3>
            <div className="space-y-1">
              <div className="text-foreground/60 mb-2 grid grid-cols-3 gap-2 text-[9px] uppercase">
                <div>Time</div>
                <div className="text-right">Price</div>
                <div className="text-right">Amount</div>
              </div>
              {recentTrades.map((trade, i) => (
                <div
                  key={i}
                  className={cn(
                    "grid grid-cols-3 gap-2 text-[10px]",
                    trade.side === "buy" ? "text-green-500" : "text-red-500"
                  )}
                >
                  <div className="text-foreground/60">{trade.time}</div>
                  <div className="text-right">{trade.price.toFixed(2)}</div>
                  <div className="text-foreground/80 text-right">
                    {trade.amount.toFixed(4)}
                  </div>
                </div>
              ))}
            </div>
          </HudContainer>
        </div>
      </div>
    </div>
  )
}
