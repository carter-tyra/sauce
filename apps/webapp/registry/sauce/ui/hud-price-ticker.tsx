"use client"

import * as React from "react"
import { TrendingDown, TrendingUp } from "lucide-react"
import { motion } from "motion/react"

import { cn } from "@/lib/utils"

export interface TickerItem {
  symbol: string
  name: string
  price: number
  change: number
  changePercent: number
}

export interface HudPriceTickerProps
  extends React.HTMLAttributes<HTMLDivElement> {
  items: TickerItem[]
  speed?: "slow" | "normal" | "fast"
  glow?: boolean
  pauseOnHover?: boolean
}

const HudPriceTicker = React.forwardRef<HTMLDivElement, HudPriceTickerProps>(
  (
    {
      className,
      items,
      speed = "normal",
      glow = false,
      pauseOnHover = true,
      ...props
    },
    ref
  ) => {
    const speedMap = {
      slow: 60,
      normal: 40,
      fast: 20,
    }

    const duration = speedMap[speed]

    return (
      <div
        ref={ref}
        className={cn(
          "border-hud-border bg-hud-bg/50 relative overflow-hidden border-y backdrop-blur-sm",
          glow && "shadow-[0_0_10px_rgba(255,255,255,0.1)]",
          className
        )}
        {...props}
      >
        <motion.div
          className="flex gap-8 px-4 py-3"
          animate={{
            x: [0, -1000],
          }}
          transition={{
            x: {
              repeat: Number.POSITIVE_INFINITY,
              repeatType: "loop",
              duration: duration,
              ease: "linear",
            },
          }}
          whileHover={pauseOnHover ? { animationPlayState: "paused" } : {}}
        >
          {[...items, ...items, ...items].map((item, index) => (
            <div
              key={`${item.symbol}-${index}`}
              className="flex items-center gap-4 whitespace-nowrap"
            >
              <div className="flex items-center gap-2">
                <span className="text-hud-text font-mono text-sm font-bold uppercase">
                  {item.symbol}
                </span>
                <span className="text-hud-text-secondary font-mono text-xs">
                  {item.name}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-hud-text font-mono text-sm font-bold">
                  $
                  {item.price.toLocaleString(undefined, {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </span>

                <div
                  className={cn(
                    "flex items-center gap-1 font-mono text-xs font-semibold",
                    item.change >= 0 ? "text-green-500" : "text-red-500"
                  )}
                >
                  {item.change >= 0 ? (
                    <TrendingUp className="h-3 w-3" />
                  ) : (
                    <TrendingDown className="h-3 w-3" />
                  )}
                  <span>
                    {item.change >= 0 ? "+" : ""}
                    {item.changePercent.toFixed(2)}%
                  </span>
                </div>
              </div>

              <div className="bg-hud-border h-4 w-px" />
            </div>
          ))}
        </motion.div>
      </div>
    )
  }
)
HudPriceTicker.displayName = "HudPriceTicker"

export { HudPriceTicker }
