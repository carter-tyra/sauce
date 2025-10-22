import { HudCard, HudCardContent } from "@/registry/sauce/ui/hud-card"
import { HudMasonryGrid } from "@/registry/sauce/ui/hud-masonry-grid"

const items = [
  { id: 1, height: 120, content: "Item 1" },
  { id: 2, height: 180, content: "Item 2" },
  { id: 3, height: 140, content: "Item 3" },
  { id: 4, height: 200, content: "Item 4" },
  { id: 5, height: 160, content: "Item 5" },
  { id: 6, height: 130, content: "Item 6" },
]

export default function MasonryGridDemo() {
  return (
    <HudMasonryGrid columns={3} gap={16} responsive>
      {items.map((item) => (
        <HudCard key={item.id} style={{ height: item.height }}>
          <HudCardContent className="flex h-full items-center justify-center">
            <span className="font-mono text-sm">{item.content}</span>
          </HudCardContent>
        </HudCard>
      ))}
    </HudMasonryGrid>
  )
}
