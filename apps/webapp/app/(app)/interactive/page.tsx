"use client"

import { HudContainer } from "@/registry/sauce/ui/hud-container"
import { HudPopover } from "@/registry/sauce/ui/hud-popover"
import { HudContextMenu} from "@/registry/sauce/ui/hud-context-menu"
import { HudResizablePanelGroup, HudResizablePanel, HudResizableHandle } from "@/registry/sauce/ui/hud-resizable"
import { HudButton } from "@/registry/sauce/ui/hud-button"
import { Copy, Edit, Trash, Share, Download, Settings } from "lucide-react"

const contextMenuItems: HudContextMenuItem[] = [
  { label: "Copy", icon: <Copy className="w-4 h-4" />, shortcut: "Ctrl+C", onClick: () => console.log("[v0] Copy") },
  { label: "Edit", icon: <Edit className="w-4 h-4" />, shortcut: "Ctrl+E", onClick: () => console.log("[v0] Edit") },
  {
    label: "Delete",
    icon: <Trash className="w-4 h-4" />,
    shortcut: "Del",
    onClick: () => console.log("[v0] Delete"),
  },
  { separator: true, label: "" },
  {
    label: "Share",
    icon: <Share className="w-4 h-4" />,
    onClick: () => console.log("[v0] Share"),
  },
  {
    label: "Download",
    icon: <Download className="w-4 h-4" />,
    onClick: () => console.log("[v0] Download"),
  },
  { separator: true, label: "" },
  {
    label: "Settings",
    icon: <Settings className="w-4 h-4" />,
    disabled: true,
    onClick: () => console.log("[v0] Settings"),
  },
]

export default function InteractivePage() {
  return (
    <div className="min-h-screen bg-black p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <HudContainer variant="panel" className="p-6">
          <h1 className="text-3xl font-bold text-white mb-2">Interactive Components</h1>
          <p className="text-white/60">Popover, Context Menu, and Resizable components</p>
        </HudContainer>

        {/* Popover */}
        <HudContainer variant="default" className="p-6 space-y-6">
          <h2 className="text-xl font-bold text-white mb-4">HudPopover</h2>

          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-bold text-white/80 mb-3">Different Positions</h3>
              <div className="flex flex-wrap gap-4">
                <HudPopover
                  trigger={
                    <HudButton variant="hud" corners="all">
                      Top
                    </HudButton>
                  }
                  content={
                    <div className="p-4 space-y-2">
                      <div className="text-sm font-bold text-white">Mission Details</div>
                      <div className="text-xs text-white/60">Operation Nightfall</div>
                      <div className="text-xs text-white/60">Status: Active</div>
                    </div>
                  }
                  side="top"
                />

                <HudPopover
                  trigger={
                    <HudButton variant="hud" corners="all">
                      Right
                    </HudButton>
                  }
                  content={
                    <div className="p-4 space-y-2">
                      <div className="text-sm font-bold text-white">Agent Info</div>
                      <div className="text-xs text-white/60">Code: Ghost Fire</div>
                      <div className="text-xs text-white/60">Clearance: Level 5</div>
                    </div>
                  }
                  side="right"
                />

                <HudPopover
                  trigger={
                    <HudButton variant="hud" corners="all">
                      Bottom
                    </HudButton>
                  }
                  content={
                    <div className="p-4 space-y-2">
                      <div className="text-sm font-bold text-white">System Status</div>
                      <div className="text-xs text-white/60">All systems operational</div>
                      <div className="text-xs text-white/60">Last check: 2 min ago</div>
                    </div>
                  }
                  side="bottom"
                />

                <HudPopover
                  trigger={
                    <HudButton variant="hud" corners="all">
                      Left
                    </HudButton>
                  }
                  content={
                    <div className="p-4 space-y-2">
                      <div className="text-sm font-bold text-white">Notifications</div>
                      <div className="text-xs text-white/60">3 new messages</div>
                      <div className="text-xs text-white/60">1 alert pending</div>
                    </div>
                  }
                  side="left"
                />
              </div>
            </div>

            <div>
              <h3 className="text-sm font-bold text-white/80 mb-3">With Actions</h3>
              <HudPopover
                trigger={
                  <HudButton variant="hud" corners="all">
                    Open Menu
                  </HudButton>
                }
                content={
                  <div className="p-2 space-y-1 min-w-[200px]">
                    <button className="w-full px-3 py-2 text-sm text-left text-white hover:bg-white/10 transition-colors">
                      View Details
                    </button>
                    <button className="w-full px-3 py-2 text-sm text-left text-white hover:bg-white/10 transition-colors">
                      Edit Mission
                    </button>
                    <button className="w-full px-3 py-2 text-sm text-left text-white hover:bg-white/10 transition-colors">
                      Archive
                    </button>
                  </div>
                }
              />
            </div>
          </div>
        </HudContainer>

        {/* Context Menu */}
        <HudContainer variant="default" className="p-6 space-y-6">
          <h2 className="text-xl font-bold text-white mb-4">HudContextMenu</h2>

          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-bold text-white/80 mb-3">Right-click to open menu</h3>
              <HudContextMenu items={contextMenuItems}>
                <div className="p-8 bg-black/50 border-2 border-white/20 hud-corners text-center">
                  <div className="text-white mb-2">Right-click anywhere in this area</div>
                  <div className="text-sm text-white/60">Context menu will appear with actions</div>
                </div>
              </HudContextMenu>
            </div>
          </div>
        </HudContainer>

        {/* Resizable */}
        <HudContainer variant="default" className="p-6 space-y-6">
          <h2 className="text-xl font-bold text-white mb-4">HudResizable</h2>

          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-bold text-white/80 mb-3">Horizontal Split</h3>
              <HudResizablePanelGroup direction="horizontal" className="h-64 border-2 border-white/20 hud-corners">
                <div className="h-full p-4 bg-black/50">
                  <div className="text-sm font-bold text-white mb-2">Left Panel</div>
                  <div className="text-xs text-white/60">Drag the divider to resize</div>
                </div>
                <div className="h-full p-4 bg-black/30">
                  <div className="text-sm font-bold text-white mb-2">Right Panel</div>
                  <div className="text-xs text-white/60">This panel adjusts automatically</div>
                </div>
              </HudResizable>
            </div>

            <div>
              <h3 className="text-sm font-bold text-white/80 mb-3">Vertical Split</h3>
              <HudResizable direction="vertical" className="h-96 border-2 border-white/20 hud-corners">
                <div className="w-full p-4 bg-black/50">
                  <div className="text-sm font-bold text-white mb-2">Top Panel</div>
                  <div className="text-xs text-white/60">Drag the divider to resize vertically</div>
                </div>
                <div className="w-full p-4 bg-black/30">
                  <div className="text-sm font-bold text-white mb-2">Bottom Panel</div>
                  <div className="text-xs text-white/60">This panel adjusts automatically</div>
                </div>
              </HudResizable>
            </div>
          </div>
        </HudContainer>
      </div>
    </div>
  )
}
