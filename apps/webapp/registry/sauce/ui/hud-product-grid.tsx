"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { Flame } from "lucide-react"

export interface HudProductItem {
  id: string
  name: string
  image: string | React.ReactNode
  sales: number
  badge?: "hot" | "new" | "sale"
}

export interface HudProductGridProps extends React.HTMLAttributes<HTMLDivElement> {
  products: HudProductItem[]
  columns?: 2 | 3 | 4
  onProductClick?: (product: HudProductItem) => void
  corners?: boolean
  glow?: boolean
}

const HudProductGrid = React.forwardRef<HTMLDivElement, HudProductGridProps>(
  ({ className, products, columns = 3, onProductClick, corners = true, glow = false, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "grid gap-3",
          columns === 2 && "grid-cols-2",
          columns === 3 && "grid-cols-3",
          columns === 4 && "grid-cols-4",
          className,
        )}
        {...props}
      >
        {products.map((product) => (
          <div
            key={product.id}
            onClick={() => onProductClick?.(product)}
            className={cn(
              "relative bg-hud-bg border border-hud-border p-3 transition-all cursor-pointer group",
              "hover:border-hud-accent hover:bg-hud-accent/5",
              corners && "hud-corners",
              glow && "hover:shadow-[0_0_20px_rgba(255,159,67,0.3)]",
              onProductClick && "cursor-pointer",
            )}
          >
            {/* Badge */}
            {product.badge === "hot" && (
              <div className="absolute top-2 right-2 z-10 bg-orange-500 rounded-full p-1.5">
                <Flame className="w-3 h-3 text-white" />
              </div>
            )}
            {product.badge === "new" && (
              <div className="absolute top-2 right-2 z-10 bg-green-500 text-white text-[10px] font-mono px-2 py-0.5 rounded">
                NEW
              </div>
            )}
            {product.badge === "sale" && (
              <div className="absolute top-2 right-2 z-10 bg-red-500 text-white text-[10px] font-mono px-2 py-0.5 rounded">
                SALE
              </div>
            )}

            {/* Product Image */}
            <div className="aspect-square mb-2 flex items-center justify-center bg-black/20 rounded overflow-hidden">
              {typeof product.image === "string" ? (
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                product.image
              )}
            </div>

            {/* Product Info */}
            <div className="space-y-1">
              <h4 className="text-xs font-mono text-hud-text truncate group-hover:text-hud-accent transition-colors">
                {product.name}
              </h4>
              <p className="text-[10px] font-mono text-hud-text-secondary">{product.sales.toLocaleString()} Sales</p>
            </div>
          </div>
        ))}
      </div>
    )
  },
)
HudProductGrid.displayName = "HudProductGrid"

export { HudProductGrid }
