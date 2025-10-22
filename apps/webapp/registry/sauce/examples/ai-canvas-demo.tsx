"use client"

import { HudCanvas } from "@/registry/sauce/ui/hud-ai-canvas"
import {
  Node,
  NodeContent,
  NodeHeader,
  NodeTitle,
} from "@/registry/sauce/ui/hud-ai-node"

export default function AiCanvasDemo() {
  const nodes = [
    {
      id: "1",
      position: { x: 100, y: 100 },
      data: { label: "Input" },
    },
    {
      id: "2",
      position: { x: 300, y: 100 },
      data: { label: "Process" },
    },
  ]

  const edges = [{ id: "e1-2", source: "1", target: "2" }]

  return (
    <div className="h-[400px] w-full">
      <HudCanvas nodes={nodes} edges={edges}>
        <Node handles={{ target: true, source: true }}>
          <NodeHeader>
            <NodeTitle>AI Node</NodeTitle>
          </NodeHeader>
          <NodeContent>Processing...</NodeContent>
        </Node>
      </HudCanvas>
    </div>
  )
}
