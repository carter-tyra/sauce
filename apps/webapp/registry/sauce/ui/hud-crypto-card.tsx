"use client"

import * as React from "react"
import { motion } from "motion/react"
import { cn } from "@/lib/utils"
import { TrendingUp, TrendingDown, Minus } from "lucide-react"
import { HudSparkline } from "./hud-sparkline"

export interface HudCryptoCardProps extends React.HTMLAttributes<HTMLDivElement> {
  symbol: string
  name: string
  price: number
  change: number
  changePercent: number
  volume?: number
  marketCap?: number
  sparklineData?: number[]
  icon?: React.ReactNode
  corners?: boolean
  glow?: boolean
  interactive?: boolean
  onSelect?: () => void
}

const HudCryptoCard = React.forwardRef<HTMLDivElement, HudCryptoCardProps>(
  (
    {
      className,
      symbol,
      name,
      price,
      change,
      changePercent,
      volume,
      marketCap,
      sparklineData,
      icon,
      corners = true,
      glow = false,
      interactive = false,
      onSelect,
      ...props
    },
    ref,
  ) => {
    const trend = change > 0 ? "up" : change < 0 ? "down" : "neutral"
    const [isHovered, setIsHovered] = React.useState(false)

    const cardClassName = cn(
      "relative border border-hud-border bg-hud-bg p-4 transition-all",
      corners && "hud-corner-tl hud-corner-br",
      glow && "shadow-[0_0_10px_rgba(255,255,255,0.1)]",
      interactive && "cursor-pointer hover:border-hud-accent hover:shadow-[0_0_15px_rgba(255,255,255,0.2)]",
      className,
    )

    const sparklineGlow = interactive ? isHovered : glow

    const content = (
      <>
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            {icon && <div className="h-8 w-8 flex items-center justify-center">{icon}</div>}
            <div>
              <h3 className="font-mono text-lg font-bold text-hud-text uppercase">{symbol}</h3>
              <p className="font-mono text-xs text-hud-text-secondary">{name}</p>
            </div>
          </div>

          <div
            className={cn(
              "flex items-center gap-1 px-2 py-1 border rounded-sm font-mono text-xs font-semibold",
              trend === "up" && "border-green-500/30 bg-green-500/10 text-green-500",
              trend === "down" && "border-red-500/30 bg-red-500/10 text-red-500",
              trend === "neutral" && "border-hud-border bg-hud-bg text-hud-text-secondary",
            )}
          >
            {trend === "up" && <TrendingUp className="h-3 w-3" />}
            {trend === "down" && <TrendingDown className="h-3 w-3" />}
            {trend === "neutral" && <Minus className="h-3 w-3" />}
            <span>
              {change >= 0 ? "+" : ""}
              {changePercent.toFixed(2)}%
            </span>
          </div>
        </div>

        {/* Price */}
        <div className="mb-4">
          <motion.div
            className="font-mono text-2xl font-bold text-hud-text"
            key={price}
            initial={{ scale: 1.1, color: trend === "up" ? "#22c55e" : trend === "down" ? "#ef4444" : "#ffffff" }}
            animate={{ scale: 1, color: "#ffffff" }}
            transition={{ duration: 0.3 }}
          >
            ${price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </motion.div>
          <div
            className={cn(
              "font-mono text-sm",
              trend === "up" && "text-green-500",
              trend === "down" && "text-red-500",
              trend === "neutral" && "text-hud-text-secondary",
            )}
          >
            {change >= 0 ? "+" : ""}${Math.abs(change).toFixed(2)}
          </div>
        </div>

        {/* Sparkline */}
        {sparklineData && sparklineData.length > 0 && (
          <div className="mb-4">
            <HudSparkline data={sparklineData} trend={trend} height={40} glow={sparklineGlow} />
          </div>
        )}

        {/* Stats */}
        {(volume !== undefined || marketCap !== undefined) && (
          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-hud-border">
            {volume !== undefined && (
              <div>
                <div className="font-mono text-xs text-hud-text-secondary uppercase mb-1">Volume</div>
                <div className="font-mono text-sm font-semibold text-hud-text">${(volume / 1000000).toFixed(2)}M</div>
              </div>
            )}
            {marketCap !== undefined && (
              <div>
                <div className="font-mono text-xs text-hud-text-secondary uppercase mb-1">Market Cap</div>
                <div className="font-mono text-sm font-semibold text-hud-text">
                  ${(marketCap / 1000000000).toFixed(2)}B
                </div>
              </div>
            )}
          </div>
        )}
      </>
    )

    if (interactive) {
      return (
        <motion.div
          ref={ref}
          className={cardClassName}
          onClick={onSelect}
          whileHover={{ scale: 1.02 }}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          {...props}
        >
          {content}
        </motion.div>
      )
    }

    return (
      <div
        ref={ref}
        className={cardClassName}
        onClick={onSelect}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        {...props}
      >
        {content}
      </div>
    )
  },
)
HudCryptoCard.displayName = "HudCryptoCard"

export { HudCryptoCard }
