"use client"

import * as React from "react"
import {
  ArrowDown,
  ArrowUp,
  Bell,
  Copy,
  CornerUpLeft,
  CornerUpRight,
  FileText,
  GalleryVerticalEnd,
  LineChart,
  Link,
  MoreHorizontal,
  Settings2,
  Star,
  Trash,
  Trash2,
} from "lucide-react"

import { HudButton } from "@/registry/sauce/ui/hud-button"
import {
  HudPopover,
  HudPopoverContent,
  HudPopoverTrigger,
} from "@/registry/sauce/ui/hud-popover"
import {
  HudSidebar,
  HudSidebarContent,
  HudSidebarGroup,
  HudSidebarGroupContent,
  HudSidebarMenu,
  HudSidebarMenuButton,
  HudSidebarMenuItem,
} from "@/registry/sauce/ui/hud-sidebar-two"

const data = [
  [
    {
      label: "Customize Page",
      icon: Settings2,
    },
    {
      label: "Turn into wiki",
      icon: FileText,
    },
  ],
  [
    {
      label: "Copy Link",
      icon: Link,
    },
    {
      label: "Duplicate",
      icon: Copy,
    },
    {
      label: "Move to",
      icon: CornerUpRight,
    },
    {
      label: "Move to Trash",
      icon: Trash2,
    },
  ],
  [
    {
      label: "Undo",
      icon: CornerUpLeft,
    },
    {
      label: "View analytics",
      icon: LineChart,
    },
    {
      label: "Version History",
      icon: GalleryVerticalEnd,
    },
    {
      label: "Show delete pages",
      icon: Trash,
    },
    {
      label: "Notifications",
      icon: Bell,
    },
  ],
  [
    {
      label: "Import",
      icon: ArrowUp,
    },
    {
      label: "Export",
      icon: ArrowDown,
    },
  ],
]

export function NavActions() {
  const [isOpen, setIsOpen] = React.useState(false)

  React.useEffect(() => {
    setIsOpen(true)
  }, [])

  return (
    <div className="flex items-center gap-2 text-sm">
      <div className="text-foreground-secondary hidden font-mono text-xs font-medium tracking-[-0.03em] md:inline-block">
        Edit Oct 08
      </div>
      <HudButton
        variant="ghost"
        size="icon"
        className="text-foreground-secondary h-7 w-7 font-mono"
      >
        <Star className="text-foreground-secondary text-xs tracking-[-0.03em]" />
      </HudButton>
      <HudPopover open={isOpen} onOpenChange={setIsOpen}>
        <HudPopoverTrigger asChild>
          <HudButton
            variant="ghost"
            size="icon"
            className="data-[state=open]:bg-accent text-foreground-secondary h-7 w-7 font-mono text-xs tracking-[-0.03em]"
          >
            <MoreHorizontal className="text-foreground-secondary text-xs tracking-[-0.03em]" />
          </HudButton>
        </HudPopoverTrigger>
        <HudPopoverContent
          className="text-foreground-secondary w-56 overflow-hidden p-0 font-mono text-xs tracking-[-0.03em]"
          align="end"
        >
          <HudSidebar collapsible="none" className="bg-transparent">
            <HudSidebarContent>
              {data.map((group, index) => (
                <HudSidebarGroup
                  key={index}
                  className="text-foreground-secondary border-b font-mono text-xs tracking-[-0.03em] last:border-none"
                >
                  <HudSidebarGroupContent className="gap-0">
                    <HudSidebarMenu>
                      {group.map((item, index) => (
                        <HudSidebarMenuItem key={index}>
                          <HudSidebarMenuButton>
                            <item.icon className="text-foreground-secondary tracking-[-0.03em]" />
                            <span className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                              {item.label}
                            </span>
                          </HudSidebarMenuButton>
                        </HudSidebarMenuItem>
                      ))}
                    </HudSidebarMenu>
                  </HudSidebarGroupContent>
                </HudSidebarGroup>
              ))}
            </HudSidebarContent>
          </HudSidebar>
        </HudPopoverContent>
      </HudPopover>
    </div>
  )
}
