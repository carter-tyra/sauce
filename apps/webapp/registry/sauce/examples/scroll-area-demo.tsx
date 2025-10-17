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
        <h4 className="mb-4 text-sm leading-none font-medium">Tags</h4>
        {tags.map((tag) => (
          <React.Fragment key={tag}>
            <div className="text-sm">{tag}</div>
            <HudSeparator className="my-2" />
          </React.Fragment>
        ))}
      </div>
    </HudScrollArea>
  )
}
