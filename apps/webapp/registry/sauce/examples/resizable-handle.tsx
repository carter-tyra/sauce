import {
  HudResizableHandle,
  HudResizablePanel,
  HudResizablePanelGroup,
} from "@/registry/sauce/ui/hud-resizable"

export default function ResizableHandleDemo() {
  return (
    <HudResizablePanelGroup
      direction="horizontal"
      className="min-h-[200px] max-w-md rounded-lg border md:min-w-[450px]"
    >
      <HudResizablePanel defaultSize={25}>
        <div className="flex h-full items-center justify-center p-6">
          <span className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
            Sidebar
          </span>
        </div>
      </HudResizablePanel>
      <HudResizableHandle withHandle />
      <HudResizablePanel defaultSize={75}>
        <div className="flex h-full items-center justify-center p-6">
          <span className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
            Content
          </span>
        </div>
      </HudResizablePanel>
    </HudResizablePanelGroup>
  )
}
