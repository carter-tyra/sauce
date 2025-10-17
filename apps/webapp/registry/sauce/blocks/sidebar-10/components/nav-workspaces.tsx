import { ChevronRight, MoreHorizontal, Plus } from "lucide-react"

import {
  HudCollapsible,
  HudCollapsibleContent,
  HudCollapsibleTrigger,
} from "@/registry/sauce/ui/hud-collapsible"
import {
  HudSidebarGroup,
  HudSidebarGroupContent,
  HudSidebarGroupLabel,
  HudSidebarMenu,
  HudSidebarMenuAction,
  HudSidebarMenuButton,
  HudSidebarMenuItem,
  HudSidebarMenuSub,
  HudSidebarMenuSubButton,
  HudSidebarMenuSubItem,
} from "@/registry/sauce/ui/hud-sidebar-two"

export function NavWorkspaces({
  workspaces,
}: {
  workspaces: {
    name: string
    emoji: React.ReactNode
    pages: {
      name: string
      emoji: React.ReactNode
    }[]
  }[]
}) {
  return (
    <HudSidebarGroup>
      <HudSidebarGroupLabel>Workspaces</HudSidebarGroupLabel>
      <HudSidebarGroupContent>
        <HudSidebarMenu>
          {workspaces.map((workspace) => (
            <HudCollapsible key={workspace.name}>
              <HudSidebarMenuItem>
                <HudSidebarMenuButton asChild>
                  <a href="#">
                    <span>{workspace.emoji}</span>
                    <span>{workspace.name}</span>
                  </a>
                </HudSidebarMenuButton>
                <HudCollapsibleTrigger asChild>
                  <HudSidebarMenuAction
                    className="bg-sidebar-accent text-sidebar-accent-foreground left-2 data-[state=open]:rotate-90"
                    showOnHover
                  >
                    <ChevronRight />
                  </HudSidebarMenuAction>
                </HudCollapsibleTrigger>
                <HudSidebarMenuAction showOnHover>
                  <Plus />
                </HudSidebarMenuAction>
                <HudCollapsibleContent>
                  <HudSidebarMenuSub>
                    {workspace.pages.map((page) => (
                      <HudSidebarMenuSubItem key={page.name}>
                        <HudSidebarMenuSubButton asChild>
                          <a href="#">
                            <span>{page.emoji}</span>
                            <span>{page.name}</span>
                          </a>
                        </HudSidebarMenuSubButton>
                      </HudSidebarMenuSubItem>
                    ))}
                  </HudSidebarMenuSub>
                </HudCollapsibleContent>
              </HudSidebarMenuItem>
            </HudCollapsible>
          ))}
          <HudSidebarMenuItem>
            <HudSidebarMenuButton className="text-sidebar-foreground/70">
              <MoreHorizontal />
              <span>More</span>
            </HudSidebarMenuButton>
          </HudSidebarMenuItem>
        </HudSidebarMenu>
      </HudSidebarGroupContent>
    </HudSidebarGroup>
  )
}
