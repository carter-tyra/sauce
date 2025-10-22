import { HudVirtualList } from "@/registry/sauce/ui/hud-virtual-list"

const items = Array.from({ length: 10000 }, (_, i) => ({
  id: i + 1,
  title: `Item ${i + 1}`,
  description: `Description for item ${i + 1}`,
}))

export default function VirtualListDemo() {
  return (
    <HudVirtualList
      items={items}
      height={400}
      itemHeight={60}
      renderItem={(item) => (
        <div className="border-b p-4">
          <h4 className="font-mono text-sm font-bold">{item.title}</h4>
          <p className="text-foreground-secondary font-mono text-xs">
            {item.description}
          </p>
        </div>
      )}
    />
  )
}
