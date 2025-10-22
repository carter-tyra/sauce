import * as React from "react"

import { HudScrollArea } from "@/registry/sauce/ui/hud-scroll-area"
import { HudSeparator } from "@/registry/sauce/ui/hud-separator"

const tags = Array.from({ length: 50 }).map(
  (_, i, a) => `v1.2.0-beta.${a.length - i}`
)

export default function ScrollAreaDemo() {
  return (
    <HudScrollArea className="h-72 w-48 rounded-md border">
      <div className="p-4">
        <h4 className="text-primary/90 font-mono text-sm tracking-[-0.03em]">
          Tags
        </h4>
        {tags.map((tag) => (
          <React.Fragment key={tag}>
            <div className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
              {tag}
            </div>
            <HudSeparator className="my-2" />
          </React.Fragment>
        ))}
      </div>
    </HudScrollArea>
  )
}
