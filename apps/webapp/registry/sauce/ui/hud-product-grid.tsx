"use client"

import * as React from "react"
import { Flame } from "lucide-react"

import { cn } from "@/lib/utils"

export interface HudProductItem {
  id: string
  name: string
  image: string | React.ReactNode
  sales: number
  badge?: "hot" | "new" | "sale"
}

export interface HudProductGridProps
  extends React.HTMLAttributes<HTMLDivElement> {
  products: HudProductItem[]
  columns?: 2 | 3 | 4
  onProductClick?: (product: HudProductItem) => void
  corners?: boolean
  glow?: boolean
}

const HudProductGrid = React.forwardRef<HTMLDivElement, HudProductGridProps>(
  (
    {
      className,
      products,
      columns = 3,
      onProductClick,
      corners = true,
      glow = false,
      ...props
    },
    ref
  ) => {
    return (
      <div
        ref={ref}
        className={cn(
          "grid gap-3",
          columns === 2 && "grid-cols-2",
          columns === 3 && "grid-cols-3",
          columns === 4 && "grid-cols-4",
          className
        )}
        {...props}
      >
        {products.map((product) => (
          <div
            key={product.id}
            onClick={() => onProductClick?.(product)}
            className={cn(
              "bg-hud-bg border-hud-border group relative cursor-pointer border p-3 transition-all",
              "hover:border-hud-accent hover:bg-hud-accent/5",
              corners && "hud-corners",
              glow && "hover:shadow-[0_0_20px_rgba(255,159,67,0.3)]",
              onProductClick && "cursor-pointer"
            )}
          >
            {/* Badge */}
            {product.badge === "hot" && (
              <div className="absolute top-2 right-2 z-10 rounded-full bg-orange-500 p-1.5">
                <Flame className="h-3 w-3 text-white" />
              </div>
            )}
            {product.badge === "new" && (
              <div className="absolute top-2 right-2 z-10 rounded bg-green-500 px-2 py-0.5 font-mono text-[10px] text-white">
                NEW
              </div>
            )}
            {product.badge === "sale" && (
              <div className="absolute top-2 right-2 z-10 rounded bg-red-500 px-2 py-0.5 font-mono text-[10px] text-white">
                SALE
              </div>
            )}

            {/* Product Image */}
            <div className="mb-2 flex aspect-square items-center justify-center overflow-hidden rounded bg-black/20">
              {typeof product.image === "string" ? (
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="h-full w-full object-cover"
                />
              ) : (
                product.image
              )}
            </div>

            {/* Product Info */}
            <div className="space-y-1">
              <h4 className="text-hud-text group-hover:text-hud-accent truncate font-mono text-xs transition-colors">
                {product.name}
              </h4>
              <p className="text-hud-text-secondary font-mono text-[10px]">
                {product.sales.toLocaleString()} Sales
              </p>
            </div>
          </div>
        ))}
      </div>
    )
  }
)
HudProductGrid.displayName = "HudProductGrid"

export { HudProductGrid }
