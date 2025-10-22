import {
  Node,
  NodeContent,
  NodeDescription,
  NodeHeader,
  NodeTitle,
} from "@/registry/sauce/ui/hud-ai-node"

export default function AiNodeDemo() {
  return (
    <Node handles={{ target: true, source: true }}>
      <NodeHeader>
        <NodeTitle>AI Processing Node</NodeTitle>
        <NodeDescription>Transforms input data</NodeDescription>
      </NodeHeader>
      <NodeContent>
        <div className="text-xs">
          <div>Input: Raw data</div>
          <div>Output: Processed data</div>
        </div>
      </NodeContent>
    </Node>
  )
}
