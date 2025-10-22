"use client"

import {
  IconDots,
  IconFolder,
  IconShare3,
  IconTrash,
  type Icon,
} from "@tabler/icons-react"

import {
  HudDropdownMenu,
  HudDropdownMenuContent,
  HudDropdownMenuItem,
  HudDropdownMenuSeparator,
  HudDropdownMenuTrigger,
} from "@/registry/sauce/ui/hud-dropdown-menu"
import {
  HudSidebarGroup,
  HudSidebarGroupLabel,
  HudSidebarMenu,
  HudSidebarMenuAction,
  HudSidebarMenuButton,
  HudSidebarMenuItem,
  useHudSidebar,
} from "@/registry/sauce/ui/hud-sidebar-two"

export function NavDocuments({
  items,
}: {
  items: {
    name: string
    url: string
    icon: Icon
  }[]
}) {
  const { isMobile } = useHudSidebar()

  return (
    <HudSidebarGroup className="group-data-[collapsible=icon]:hidden">
      <HudSidebarGroupLabel className="text-foreground-secondary font-mono text-[11px] tracking-[-0.03em] uppercase">
        Documents
      </HudSidebarGroupLabel>
      <HudSidebarMenu>
        {items.map((item) => (
          <HudSidebarMenuItem key={item.name}>
            <HudSidebarMenuButton asChild>
              <a href={item.url}>
                <item.icon className="text-foreground-secondary size-4" />
                <span className="text-foreground-secondary font-mono text-[11px] tracking-[-0.03em] uppercase">
                  {item.name}
                </span>
              </a>
            </HudSidebarMenuButton>
            <HudDropdownMenu>
              <HudDropdownMenuTrigger asChild>
                <HudSidebarMenuAction
                  showOnHover
                  className="data-[state=open]:bg-accent"
                >
                  <IconDots className="text-foreground-secondary size-4" />
                  <span className="sr-only">More</span>
                </HudSidebarMenuAction>
              </HudDropdownMenuTrigger>
              <HudDropdownMenuContent
                className="w-24"
                side={isMobile ? "bottom" : "right"}
                align={isMobile ? "end" : "start"}
              >
                <HudDropdownMenuItem>
                  <IconFolder className="text-foreground-secondary size-4" />
                  <span className="text-foreground-secondary font-mono text-[11px] tracking-[-0.03em] uppercase">
                    Open
                  </span>
                </HudDropdownMenuItem>
                <HudDropdownMenuItem>
                  <IconShare3 className="text-foreground-secondary size-4" />
                  <span className="text-foreground-secondary font-mono text-[11px] tracking-[-0.03em] uppercase">
                    Share
                  </span>
                </HudDropdownMenuItem>
                <HudDropdownMenuSeparator />
                <HudDropdownMenuItem variant="destructive">
                  <IconTrash className="text-foreground-secondary size-4" />
                  <span className="text-foreground-secondary font-mono text-[11px] tracking-[-0.03em] uppercase">
                    Delete
                  </span>
                </HudDropdownMenuItem>
              </HudDropdownMenuContent>
            </HudDropdownMenu>
          </HudSidebarMenuItem>
        ))}
        <HudSidebarMenuItem>
          <HudSidebarMenuButton className="text-sidebar-foreground/70">
            <IconDots className="text-foreground-secondary size-4" />
            <span className="text-foreground-secondary font-mono text-[11px] tracking-[-0.03em] uppercase">
              More
            </span>
          </HudSidebarMenuButton>
        </HudSidebarMenuItem>
      </HudSidebarMenu>
    </HudSidebarGroup>
  )
}
