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
      <HudSidebarGroupLabel className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
        Workspaces
      </HudSidebarGroupLabel>
      <HudSidebarGroupContent>
        <HudSidebarMenu>
          {workspaces.map((workspace) => (
            <HudCollapsible key={workspace.name}>
              <HudSidebarMenuItem>
                <HudSidebarMenuButton asChild>
                  <a
                    href="#"
                    className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
                  >
                    <span className="text-foreground-secondary text-xs tracking-[-0.03em]">
                      {workspace.emoji}
                    </span>
                    <span className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                      {workspace.name}
                    </span>
                  </a>
                </HudSidebarMenuButton>
                <HudCollapsibleTrigger asChild>
                  <HudSidebarMenuAction
                    className="bg-sidebar-accent text-foreground-secondary left-2 font-mono text-xs tracking-[-0.03em] data-[state=open]:rotate-90"
                    showOnHover
                  >
                    <ChevronRight className="text-foreground-secondary text-xs tracking-[-0.03em]" />
                  </HudSidebarMenuAction>
                </HudCollapsibleTrigger>
                <HudSidebarMenuAction showOnHover>
                  <Plus className="text-foreground-secondary text-xs tracking-[-0.03em]" />
                </HudSidebarMenuAction>
                <HudCollapsibleContent>
                  <HudSidebarMenuSub>
                    {workspace.pages.map((page) => (
                      <HudSidebarMenuSubItem key={page.name}>
                        <HudSidebarMenuSubButton asChild>
                          <a
                            href="#"
                            className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
                          >
                            <span className="text-foreground-secondary text-xs tracking-[-0.03em]">
                              {page.emoji}
                            </span>
                            <span className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                              {page.name}
                            </span>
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
            <HudSidebarMenuButton className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
              <MoreHorizontal className="text-foreground-secondary text-xs tracking-[-0.03em]" />
              <span className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                More
              </span>
            </HudSidebarMenuButton>
          </HudSidebarMenuItem>
        </HudSidebarMenu>
      </HudSidebarGroupContent>
    </HudSidebarGroup>
  )
}
