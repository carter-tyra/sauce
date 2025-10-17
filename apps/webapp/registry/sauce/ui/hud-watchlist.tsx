"use client"

import * as React from "react"
import { motion } from "motion/react"
import { cn } from "@/lib/utils"
import { TrendingUp, TrendingDown, Star, Eye } from "lucide-react"
import { HudButton } from "./hud-button"

export interface WatchlistItem {
  id: string
  symbol: string
  name: string
  price: number
  change: number
  changePercent: number
  volume: number
  isFavorite?: boolean
}

export interface HudWatchlistProps extends React.HTMLAttributes<HTMLDivElement> {
  items: WatchlistItem[]
  onItemClick?: (item: WatchlistItem) => void
  onToggleFavorite?: (id: string) => void
  corners?: boolean
  glow?: boolean
  showVolume?: boolean
}

const HudWatchlist = React.forwardRef<HTMLDivElement, HudWatchlistProps>(
  (
    { className, items, onItemClick, onToggleFavorite, corners = true, glow = false, showVolume = true, ...props },
    ref,
  ) => {
    return (
      <div
        ref={ref}
        className={cn(
          "border border-hud-border bg-hud-bg",
          corners && "hud-corner-tl hud-corner-br",
          glow && "shadow-[0_0_10px_rgba(255,255,255,0.1)]",
          className,
        )}
        {...props}
      >
        {/* Header */}
        <div className="border-b border-hud-border px-4 py-3 bg-hud-bg/50">
          <div className="flex items-center gap-3">
            <Eye className="h-4 w-4 text-hud-accent" />
            <h3 className="font-mono text-sm font-bold text-hud-text uppercase tracking-wider">Watchlist</h3>
          </div>
        </div>

        {/* Column Headers */}
        <div className="border-b border-hud-border px-4 py-2 bg-hud-bg/30">
          <div className="grid grid-cols-12 gap-4 font-mono text-xs text-hud-text-secondary uppercase">
            <div className="col-span-1"></div>
            <div className="col-span-3">Asset</div>
            <div className="col-span-3 text-right">Price</div>
            <div className="col-span-2 text-right">Change</div>
            {showVolume && <div className="col-span-3 text-right">Volume</div>}
          </div>
        </div>

        {/* Items */}
        <div className="divide-y divide-hud-border/50 max-h-[600px] overflow-y-auto">
          {items.map((item, index) => (
            <motion.div
              key={item.id}
              className="px-4 py-3 hover:bg-hud-bg/50 transition-colors cursor-pointer"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.03 }}
              onClick={() => onItemClick?.(item)}
            >
              <div className="grid grid-cols-12 gap-4 items-center">
                {/* Favorite */}
                <div className="col-span-1">
                  <HudButton
                    variant="ghost"
                    size="sm"
                    className="h-6 w-6 p-0"
                    onClick={(e) => {
                      e.stopPropagation()
                      onToggleFavorite?.(item.id)
                    }}
                  >
                    <Star
                      className={cn(
                        "h-3 w-3",
                        item.isFavorite ? "fill-yellow-500 text-yellow-500" : "text-hud-text-secondary",
                      )}
                    />
                  </HudButton>
                </div>

                {/* Asset */}
                <div className="col-span-3">
                  <div className="font-mono text-sm font-bold text-hud-text uppercase">{item.symbol}</div>
                  <div className="font-mono text-xs text-hud-text-secondary">{item.name}</div>
                </div>

                {/* Price */}
                <div className="col-span-3 text-right">
                  <motion.div
                    className="font-mono text-sm font-semibold text-hud-text"
                    key={item.price}
                    initial={{ scale: 1.1, color: item.change >= 0 ? "#22c55e" : "#ef4444" }}
                    animate={{ scale: 1, color: "#ffffff" }}
                    transition={{ duration: 0.3 }}
                  >
                    ${item.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </motion.div>
                </div>

                {/* Change */}
                <div className="col-span-2 text-right">
                  <div
                    className={cn(
                      "inline-flex items-center gap-1 px-2 py-1 border rounded-sm font-mono text-xs font-semibold",
                      item.change >= 0
                        ? "border-green-500/30 bg-green-500/10 text-green-500"
                        : "border-red-500/30 bg-red-500/10 text-red-500",
                    )}
                  >
                    {item.change >= 0 ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                    <span>
                      {item.change >= 0 ? "+" : ""}
                      {item.changePercent.toFixed(2)}%
                    </span>
                  </div>
                </div>

                {/* Volume */}
                {showVolume && (
                  <div className="col-span-3 text-right">
                    <div className="font-mono text-sm text-hud-text-secondary">
                      ${(item.volume / 1000000).toFixed(2)}M
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    )
  },
)
HudWatchlist.displayName = "HudWatchlist"

export { HudWatchlist }
