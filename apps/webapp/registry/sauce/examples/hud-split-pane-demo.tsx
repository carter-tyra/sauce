import { HudSplitPane } from "@/registry/sauce/ui/hud-split-pane"

export default function HudSplitPaneDemo() {
  return (
    <div className="h-[400px] rounded-lg border">
      <HudSplitPane direction="horizontal" defaultSize={40}>
        <div className="bg-foreground/5 flex h-full items-center justify-center p-4">
          <p className="font-mono text-sm">Left Pane</p>
        </div>
        <div className="bg-foreground/10 flex h-full items-center justify-center p-4">
          <p className="font-mono text-sm">Right Pane</p>
        </div>
      </HudSplitPane>
    </div>
  )
}
