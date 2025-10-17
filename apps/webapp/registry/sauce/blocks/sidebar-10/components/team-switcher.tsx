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
              <div className="bg-sidebar-primary text-sidebar-primary-foreground flex aspect-square size-5 items-center justify-center ">
                <activeTeam.logo className="size-3" />
              </div>
              <span className="truncate font-medium">{activeTeam.name}</span>
              <ChevronDown className="opacity-50" />
            </HudSidebarMenuButton>
          </HudDropdownMenuTrigger>
          <HudDropdownMenuContent
            className="w-64 "
            align="start"
            side="bottom"
            sideOffset={4}
          >
            <HudDropdownMenuLabel className="text-muted-foreground text-xs">
              Teams
            </HudDropdownMenuLabel>
            {teams.map((team, index) => (
              <HudDropdownMenuItem
                key={team.name}
                onClick={() => setActiveTeam(team)}
                className="gap-2 p-2"
              >
                <div className="flex size-6 items-center justify-center  border">
                  <team.logo className="size-4 shrink-0" />
                </div>
                {team.name}
                <HudDropdownMenuShortcut>⌘{index + 1}</HudDropdownMenuShortcut>
              </HudDropdownMenuItem>
            ))}
            <HudDropdownMenuSeparator />
            <HudDropdownMenuItem className="gap-2 p-2">
              <div className="bg-background flex size-6 items-center justify-center  border">
                <Plus className="size-4" />
              </div>
              <div className="text-muted-foreground font-medium">Add team</div>
            </HudDropdownMenuItem>
          </HudDropdownMenuContent>
        </HudDropdownMenu>
      </HudSidebarMenuItem>
    </HudSidebarMenu>
  )
}
