import {
  HudResizableHandle,
  HudResizablePanel,
  HudResizablePanelGroup,
} from "@/registry/sauce/ui/hud-resizable"

export function ResizableDemo() {
  return (
    <div className="flex w-full flex-col gap-6">
      <HudResizablePanelGroup
        direction="horizontal"
        className="max-w-md  border md:min-w-[450px]"
      >
        <HudResizablePanel defaultSize={50}>
          <div className="flex h-[200px] items-center justify-center p-6">
            <span className="font-semibold">One</span>
          </div>
        </HudResizablePanel>
        <HudResizableHandle />
        <HudResizablePanel defaultSize={50}>
          <HudResizablePanelGroup direction="vertical">
            <HudResizablePanel defaultSize={25}>
              <div className="flex h-full items-center justify-center p-6">
                <span className="font-semibold">Two</span>
              </div>
            </HudResizablePanel>
            <HudResizableHandle />
            <HudResizablePanel defaultSize={75}>
              <div className="flex h-full items-center justify-center p-6">
                <span className="font-semibold">Three</span>
              </div>
            </HudResizablePanel>
          </HudResizablePanelGroup>
        </HudResizablePanel>
      </HudResizablePanelGroup>
      <HudResizablePanelGroup
        direction="horizontal"
        className="min-h-[200px] max-w-md  border md:min-w-[450px]"
      >
        <HudResizablePanel defaultSize={25}>
          <div className="flex h-full items-center justify-center p-6">
            <span className="font-semibold">HudSidebar</span>
          </div>
        </HudResizablePanel>
        <HudResizableHandle withHandle />
        <HudResizablePanel defaultSize={75}>
          <div className="flex h-full items-center justify-center p-6">
            <span className="font-semibold">Content</span>
          </div>
        </HudResizablePanel>
      </HudResizablePanelGroup>
      <HudResizablePanelGroup
        direction="vertical"
        className="min-h-[200px] max-w-md  border md:min-w-[450px]"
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
    </div>
  )
}
