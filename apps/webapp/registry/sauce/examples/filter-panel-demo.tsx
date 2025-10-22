"use client"

import { HudFilterPanel } from "@/registry/sauce/ui/hud-filter-panel"

const sections = [
  {
    id: "search",
    title: "Search",
    columns: 1 as const,
    controls: [
      {
        id: "query",
        type: "custom" as const,
        render: () => (
          <input
            type="text"
            placeholder="Search..."
            className="bg-background w-full rounded border px-3 py-2 font-mono text-sm"
          />
        ),
      },
    ],
  },
  {
    id: "filters",
    title: "Filters",
    columns: 2 as const,
    controls: [
      {
        id: "status",
        type: "checkbox" as const,
        label: "Active Only",
        description: "Show only active items",
      },
      {
        id: "verified",
        type: "switch" as const,
        label: "Verified",
        description: "Verified items",
      },
    ],
  },
  {
    id: "range",
    title: "Price Range",
    columns: 1 as const,
    controls: [
      {
        id: "price",
        type: "slider" as const,
        label: "Price",
        props: { min: 0, max: 1000, defaultValue: [200, 800] },
      },
    ],
  },
]

export default function FilterPanelDemo() {
  return (
    <HudFilterPanel
      title="Filters"
      description="Refine your search"
      sections={sections}
      onReset={() => console.log("Reset")}
    />
  )
}
