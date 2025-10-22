"use client"

import * as React from "react"
import { PieChart, TrendingDown, TrendingUp, Wallet } from "lucide-react"
import { motion } from "motion/react"

import { cn } from "@/lib/utils"

export interface PortfolioHolding {
  symbol: string
  name: string
  amount: number
  value: number
  change: number
  changePercent: number
  allocation: number
}

export interface HudPortfolioSummaryProps
  extends React.HTMLAttributes<HTMLDivElement> {
  totalValue: number
  totalChange: number
  totalChangePercent: number
  holdings: PortfolioHolding[]
  corners?: boolean
  glow?: boolean
  showAllocation?: boolean
}

const HudPortfolioSummary = React.forwardRef<
  HTMLDivElement,
  HudPortfolioSummaryProps
>(
  (
    {
      className,
      totalValue,
      totalChange,
      totalChangePercent,
      holdings,
      corners = true,
      glow = false,
      showAllocation = true,
      ...props
    },
    ref
  ) => {
    const trend = totalChange >= 0 ? "up" : "down"

    return (
      <div
        ref={ref}
        className={cn(
          "border-hud-border bg-hud-bg border",
          corners && "hud-corner-tl hud-corner-tr hud-corner-bl hud-corner-br",
          glow && "shadow-[0_0_10px_rgba(255,255,255,0.1)]",
          className
        )}
        {...props}
      >
        {/* Header */}
        <div className="border-hud-border bg-hud-bg/50 border-b px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Wallet className="text-hud-accent h-5 w-5" />
              <h3 className="text-hud-text font-mono text-sm font-bold tracking-wider uppercase">
                Portfolio Summary
              </h3>
            </div>
            <PieChart className="text-hud-text-secondary h-4 w-4" />
          </div>
        </div>

        {/* Total Value */}
        <div className="border-hud-border border-b px-6 py-6">
          <div className="flex items-end justify-between">
            <div>
              <div className="text-hud-text-secondary mb-2 font-mono text-xs uppercase">
                Total Value
              </div>
              <motion.div
                className="text-hud-text font-mono text-3xl font-bold"
                key={totalValue}
                initial={{ scale: 1.05 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.3 }}
              >
                $
                {totalValue.toLocaleString(undefined, {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </motion.div>
            </div>

            <div className="text-right">
              <div
                className={cn(
                  "flex items-center gap-2 font-mono text-lg font-bold",
                  trend === "up" ? "text-green-500" : "text-red-500"
                )}
              >
                {trend === "up" ? (
                  <TrendingUp className="h-5 w-5" />
                ) : (
                  <TrendingDown className="h-5 w-5" />
                )}
                <span>
                  {totalChange >= 0 ? "+" : ""}
                  {totalChangePercent.toFixed(2)}%
                </span>
              </div>
              <div
                className={cn(
                  "font-mono text-sm",
                  trend === "up" ? "text-green-500/70" : "text-red-500/70"
                )}
              >
                {totalChange >= 0 ? "+" : ""}${Math.abs(totalChange).toFixed(2)}
              </div>
            </div>
          </div>
        </div>

        {/* Holdings */}
        <div className="divide-hud-border divide-y">
          {holdings.map((holding, index) => (
            <motion.div
              key={holding.symbol}
              className="hover:bg-hud-bg/50 px-6 py-4 transition-colors"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="mb-1 flex items-center gap-3">
                    <span className="text-hud-text font-mono text-sm font-bold uppercase">
                      {holding.symbol}
                    </span>
                    <span className="text-hud-text-secondary font-mono text-xs">
                      {holding.name}
                    </span>
                  </div>
                  <div className="text-hud-text-secondary font-mono text-xs">
                    {holding.amount.toFixed(4)} units
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-hud-text mb-1 font-mono text-sm font-semibold">
                    $
                    {holding.value.toLocaleString(undefined, {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </div>
                  <div className="flex items-center justify-end gap-2">
                    <span
                      className={cn(
                        "font-mono text-xs font-semibold",
                        holding.change >= 0 ? "text-green-500" : "text-red-500"
                      )}
                    >
                      {holding.change >= 0 ? "+" : ""}
                      {holding.changePercent.toFixed(2)}%
                    </span>
                    {showAllocation && (
                      <span className="text-hud-text-secondary font-mono text-xs">
                        ({holding.allocation.toFixed(1)}%)
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Allocation Bar */}
              {showAllocation && (
                <div className="bg-hud-border mt-2 h-1 overflow-hidden rounded-full">
                  <motion.div
                    className={cn(
                      "h-full",
                      holding.change >= 0 ? "bg-green-500" : "bg-red-500"
                    )}
                    initial={{ width: 0 }}
                    animate={{ width: `${holding.allocation}%` }}
                    transition={{ delay: index * 0.05 + 0.2, duration: 0.5 }}
                  />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    )
  }
)
HudPortfolioSummary.displayName = "HudPortfolioSummary"

export { HudPortfolioSummary }
