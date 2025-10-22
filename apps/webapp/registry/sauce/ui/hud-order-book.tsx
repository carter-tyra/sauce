"use client"

import * as React from "react"
import { motion } from "motion/react"

import { cn } from "@/lib/utils"

export interface OrderBookEntry {
  price: number
  amount: number
  total: number
}

export interface HudOrderBookProps
  extends React.HTMLAttributes<HTMLDivElement> {
  bids: OrderBookEntry[]
  asks: OrderBookEntry[]
  currentPrice?: number
  maxDepth?: number
  corners?: boolean
  glow?: boolean
}

const HudOrderBook = React.forwardRef<HTMLDivElement, HudOrderBookProps>(
  (
    {
      className,
      bids,
      asks,
      currentPrice,
      maxDepth = 10,
      corners = true,
      glow = false,
      ...props
    },
    ref
  ) => {
    const displayBids = bids.slice(0, maxDepth)
    const displayAsks = asks.slice(0, maxDepth).reverse()

    const maxTotal = Math.max(
      ...displayBids.map((b) => b.total),
      ...displayAsks.map((a) => a.total)
    )

    return (
      <div
        ref={ref}
        className={cn(
          "border-hud-border bg-hud-bg border",
          corners && "hud-corner-tl hud-corner-br",
          glow && "shadow-[0_0_10px_rgba(255,255,255,0.1)]",
          className
        )}
        {...props}
      >
        {/* Header */}
        <div className="border-hud-border bg-hud-bg/50 border-b px-4 py-3">
          <div className="text-hud-text-secondary grid grid-cols-3 gap-4 font-mono text-xs uppercase">
            <div className="text-left">Price</div>
            <div className="text-right">Amount</div>
            <div className="text-right">Total</div>
          </div>
        </div>

        {/* Asks (Sell Orders) */}
        <div className="divide-hud-border/50 divide-y">
          {displayAsks.map((ask, index) => (
            <motion.div
              key={`ask-${index}`}
              className="relative px-4 py-2 transition-colors hover:bg-red-500/5"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: index * 0.02 }}
            >
              {/* Depth Bar */}
              <div
                className="absolute inset-y-0 right-0 bg-red-500/10"
                style={{ width: `${(ask.total / maxTotal) * 100}%` }}
              />

              <div className="relative grid grid-cols-3 gap-4 font-mono text-sm">
                <div className="text-left font-semibold text-red-500">
                  {ask.price.toFixed(2)}
                </div>
                <div className="text-hud-text text-right">
                  {ask.amount.toFixed(4)}
                </div>
                <div className="text-hud-text-secondary text-right">
                  {ask.total.toFixed(4)}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Current Price */}
        {currentPrice !== undefined && (
          <div className="border-hud-accent bg-hud-accent/5 border-y px-4 py-3">
            <div className="flex items-center justify-between">
              <span className="text-hud-text-secondary font-mono text-xs uppercase">
                Current Price
              </span>
              <motion.span
                className="text-hud-accent font-mono text-lg font-bold"
                key={currentPrice}
                initial={{ scale: 1.1 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.3 }}
              >
                ${currentPrice.toFixed(2)}
              </motion.span>
            </div>
          </div>
        )}

        {/* Bids (Buy Orders) */}
        <div className="divide-hud-border/50 divide-y">
          {displayBids.map((bid, index) => (
            <motion.div
              key={`bid-${index}`}
              className="relative px-4 py-2 transition-colors hover:bg-green-500/5"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: index * 0.02 }}
            >
              {/* Depth Bar */}
              <div
                className="absolute inset-y-0 right-0 bg-green-500/10"
                style={{ width: `${(bid.total / maxTotal) * 100}%` }}
              />

              <div className="relative grid grid-cols-3 gap-4 font-mono text-sm">
                <div className="text-left font-semibold text-green-500">
                  {bid.price.toFixed(2)}
                </div>
                <div className="text-hud-text text-right">
                  {bid.amount.toFixed(4)}
                </div>
                <div className="text-hud-text-secondary text-right">
                  {bid.total.toFixed(4)}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    )
  }
)
HudOrderBook.displayName = "HudOrderBook"

export { HudOrderBook }
