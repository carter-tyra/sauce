"use client"

import * as React from "react"
import { ChevronDown, Plus } from "lucide-react"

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
} from "@/registry/sauce/ui/hud-sidebar-two"

export function TeamSwitcher({
  teams,
}: {
  teams: {
    name: string
    logo: React.ElementType
    plan: string
  }[]
}) {
  const [activeTeam, setActiveTeam] = React.useState(teams[0])

  if (!activeTeam) {
    return null
  }

  return (
    <HudSidebarMenu>
      <HudSidebarMenuItem>
        <HudDropdownMenu>
          <HudDropdownMenuTrigger asChild>
            <HudSidebarMenuButton className="w-fit px-1.5">
              <div className="bg-sidebar-primary text-sidebar-primary-foreground flex aspect-square size-5 items-center justify-center rounded-none">
                <activeTeam.logo className="size-3" />
              </div>
              <span className="text-foreground-secondary truncate font-mono text-sm tracking-[-0.03em]">
                {activeTeam.name}
              </span>
              <ChevronDown className="text-foreground-secondary text-xs tracking-[-0.03em] opacity-50" />
            </HudSidebarMenuButton>
          </HudDropdownMenuTrigger>
          <HudDropdownMenuContent
            className="text-foreground-secondary w-64 font-mono tracking-[-0.03em]"
            align="start"
            side="bottom"
            sideOffset={4}
          >
            <HudDropdownMenuLabel className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
              Teams
            </HudDropdownMenuLabel>
            {teams.map((team, index) => (
              <HudDropdownMenuItem
                key={team.name}
                onClick={() => setActiveTeam(team)}
                className="gap-2 p-2"
              >
                <div className="flex size-6 items-center justify-center rounded-none border">
                  <team.logo className="text-foreground-secondary size-4 shrink-0 tracking-[-0.03em]" />
                </div>
                <span className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                  {team.name}
                </span>
                <HudDropdownMenuShortcut className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                  ⌘{index + 1}
                </HudDropdownMenuShortcut>
              </HudDropdownMenuItem>
            ))}
            <HudDropdownMenuSeparator />
            <HudDropdownMenuItem className="gap-2 p-2">
              <div className="bg-background flex size-6 items-center justify-center rounded-none border">
                <Plus className="text-foreground-secondary size-4 tracking-[-0.03em]" />
              </div>
              <div className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                Add team
              </div>
            </HudDropdownMenuItem>
          </HudDropdownMenuContent>
        </HudDropdownMenu>
      </HudSidebarMenuItem>
    </HudSidebarMenu>
  )
}
