import { HudProductGrid } from "@/registry/sauce/ui/hud-product-grid"

const products = [
  {
    id: "1",
    name: "Product A",
    image: "🎯",
    sales: 1234,
    badge: "hot" as const,
  },
  {
    id: "2",
    name: "Product B",
    image: "⚡",
    sales: 856,
    badge: "new" as const,
  },
  {
    id: "3",
    name: "Product C",
    image: "🚀",
    sales: 2145,
  },
  {
    id: "4",
    name: "Product D",
    image: "💎",
    sales: 543,
    badge: "sale" as const,
  },
]

export default function ProductGridDemo() {
  return (
    <HudProductGrid
      products={products}
      columns={2}
      onProductClick={(product) => console.log("Clicked:", product)}
      corners
      glow
    />
  )
}
