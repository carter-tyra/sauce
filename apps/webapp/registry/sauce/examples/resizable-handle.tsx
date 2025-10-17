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
          <span className="font-semibold">Sidebar</span>
        </div>
      </HudResizablePanel>
      <HudResizableHandle withHandle />
      <HudResizablePanel defaultSize={75}>
        <div className="flex h-full items-center justify-center p-6">
          <span className="font-semibold">Content</span>
        </div>
      </HudResizablePanel>
    </HudResizablePanelGroup>
  )
}
