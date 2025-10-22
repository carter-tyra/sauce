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
    logo: React.ElementType<{ className: string }>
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
              <div className="bg-sidebar-primary text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center">
                <activeTeam.logo className="text-foreground-secondary size-4" />
              </div>
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="text-foreground-secondary truncate font-mono text-sm font-medium tracking-[-0.03em]">
                  {activeTeam.name}
                </span>
                <span className="text-foreground-secondary truncate font-mono text-xs tracking-[-0.03em]">
                  {activeTeam.plan}
                </span>
              </div>
              <ChevronsUpDown className="text-foreground-secondary ml-auto size-4" />
            </HudSidebarMenuButton>
          </HudDropdownMenuTrigger>
          <HudDropdownMenuContent
            className="w-(--radix-dropdown-menu-trigger-width) min-w-56"
            align="start"
            side={isMobile ? "bottom" : "right"}
            sideOffset={4}
          >
            <HudDropdownMenuLabel className="text-foreground-secondary font-mono text-sm tracking-[-0.03em] uppercase">
              Teams
            </HudDropdownMenuLabel>
            {teams.map((team, index) => (
              <HudDropdownMenuItem
                key={team.name}
                onClick={() => setActiveTeam(team)}
                className="text-foreground-secondary gap-2 p-2 font-mono text-sm tracking-[-0.03em]"
              >
                <div className="flex size-6 items-center justify-center border">
                  <team.logo className="text-foreground-secondary size-3.5 shrink-0" />
                </div>
                {team.name}
                <HudDropdownMenuShortcut className="text-foreground-secondary font-mono text-sm tracking-[-0.03em]">
                  ⌘{index + 1}
                </HudDropdownMenuShortcut>
              </HudDropdownMenuItem>
            ))}
            <HudDropdownMenuSeparator className="bg-foreground-secondary" />
            <HudDropdownMenuItem className="text-foreground-secondary gap-2 p-2 font-mono text-sm tracking-[-0.03em]">
              <div className="flex size-6 items-center justify-center border bg-transparent">
                <Plus className="text-foreground-secondary size-4" />
              </div>
              <div className="text-foreground-secondary font-mono text-sm tracking-[-0.03em]">
                Add team
              </div>
            </HudDropdownMenuItem>
          </HudDropdownMenuContent>
        </HudDropdownMenu>
      </HudSidebarMenuItem>
    </HudSidebarMenu>
  )
}
