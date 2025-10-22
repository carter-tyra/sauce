import { HudSplitPane } from "@/registry/sauce/ui/hud-split-pane"

export default function SplitPaneDemo() {
  return (
    <div className="h-[400px]">
      <HudSplitPane direction="horizontal" defaultSize={50}>
        <div className="bg-card flex h-full items-center justify-center border p-4">
          <p className="font-mono text-sm">Left Pane</p>
        </div>
        <div className="bg-card flex h-full items-center justify-center border p-4">
          <p className="font-mono text-sm">Right Pane</p>
        </div>
      </HudSplitPane>
    </div>
  )
}
