"use client"

import * as React from "react"
import { ChevronsUpDown, Plus } from "lucide-react"

import {
  HudDropdownMenu,
  HudDropdownMenuContent,
  HudDropdownMenuItem,
  HudDropdownMenuLabel,
  HudDropdownMenuSeparator,
  HudDropdownMenuShortcut,
  HudDropdownMenuTrigger,
} from "@/registry/sauce/ui/hud-dropdown-menu"
import {
  HudSidebarMenu,
  HudSidebarMenuButton,
  HudSidebarMenuItem,
  useHudSidebar,
} from "@/registry/sauce/ui/hud-sidebar-two"

export function TeamSwitcher({
  teams,
}: {
  teams: {
    name: string
    logo: React.ElementType<{ className?: string }>
    plan: string
  }[]
}) {
  const { isMobile } = useHudSidebar()
  const [activeTeam, setActiveTeam] = React.useState(teams[0])

  if (!activeTeam) {
    return null
  }

  return (
    <HudSidebarMenu>
      <HudSidebarMenuItem>
        <HudDropdownMenu>
          <HudDropdownMenuTrigger asChild>
            <HudSidebarMenuButton
              size="lg"
              className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
            >
              <div className="bg-sidebar-primary text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center ">
                <activeTeam.logo className="size-4" />
              </div>
              <div className="grid flex-1 text-left leading-tight">
                <span className="truncate font-medium font-mono text-sm uppercase tracking-[-0.03em]">{activeTeam.name}</span>
                <span className="truncate font-mono text-foreground-secondary text-[10px] uppercase tracking-[-0.03em]">{activeTeam.plan}</span>
              </div>
              <ChevronsUpDown className="ml-auto" />
            </HudSidebarMenuButton>
          </HudDropdownMenuTrigger>
          <HudDropdownMenuContent
            className="w-(--radix-dropdown-menu-trigger-width) min-w-56 "
            align="start"
            side={isMobile ? "bottom" : "right"}
            sideOffset={4}
          >
            <HudDropdownMenuLabel className="text-muted-foreground font-mono text-xs uppercase tracking-[-0.03em]">
              Teams
            </HudDropdownMenuLabel>
            {teams.map((team, index) => (
              <HudDropdownMenuItem
                key={team.name}
                onClick={() => setActiveTeam(team)}
                className="gap-2 p-2"
              >
                <div className="flex size-6 items-center justify-center  border">
                  <team.logo className="size-3.5 shrink-0" />
                </div>
                {team.name}
                <HudDropdownMenuShortcut className="font-mono text-xs uppercase tracking-[-0.03em]">⌘{index + 1}</HudDropdownMenuShortcut>
              </HudDropdownMenuItem>
            ))}
            <HudDropdownMenuSeparator />
            <HudDropdownMenuItem className="gap-2 p-2">
              <div className="flex size-6 items-center justify-center  border bg-transparent">
                <Plus className="size-4" />
              </div>
              <div className="text-muted-foreground font-medium font-mono text-sm uppercase tracking-[-0.03em]">Add team</div>
            </HudDropdownMenuItem>
          </HudDropdownMenuContent>
        </HudDropdownMenu>
      </HudSidebarMenuItem>
    </HudSidebarMenu>
  )
}
