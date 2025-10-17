import {
  HudResizableHandle,
  HudResizablePanel,
  HudResizablePanelGroup,
} from "@/registry/sauce/ui/hud-resizable"

export default function ResizableDemo() {
  return (
    <HudResizablePanelGroup
      direction="vertical"
      className="min-h-[200px] max-w-md rounded-lg border md:min-w-[450px]"
    >
      <HudResizablePanel defaultSize={25}>
        <div className="flex h-full items-center justify-center p-6">
          <span className="font-semibold">Header</span>
        </div>
      </HudResizablePanel>
      <HudResizableHandle />
      <HudResizablePanel defaultSize={75}>
        <div className="flex h-full items-center justify-center p-6">
          <span className="font-semibold">Content</span>
        </div>
      </HudResizablePanel>
    </HudResizablePanelGroup>
  )
}
