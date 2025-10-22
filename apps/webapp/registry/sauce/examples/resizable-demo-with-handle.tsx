import {
  HudResizableHandle,
  HudResizablePanel,
  HudResizablePanelGroup,
} from "@/registry/sauce/ui/hud-resizable"

export default function ResizableDemo() {
  return (
    <HudResizablePanelGroup
      direction="horizontal"
      className="max-w-md rounded-lg border md:min-w-[450px]"
    >
      <HudResizablePanel defaultSize={50}>
        <div className="flex h-[200px] items-center justify-center p-6">
          <span className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
            One
          </span>
        </div>
      </HudResizablePanel>
      <HudResizableHandle withHandle />
      <HudResizablePanel defaultSize={50}>
        <HudResizablePanelGroup direction="vertical">
          <HudResizablePanel defaultSize={25}>
            <div className="flex h-full items-center justify-center p-6">
              <span className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                Two
              </span>
            </div>
          </HudResizablePanel>
          <HudResizableHandle withHandle />
          <HudResizablePanel defaultSize={75}>
            <div className="flex h-full items-center justify-center p-6">
              <span className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                Three
              </span>
            </div>
          </HudResizablePanel>
        </HudResizablePanelGroup>
      </HudResizablePanel>
    </HudResizablePanelGroup>
  )
}
