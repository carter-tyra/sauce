"use client"

import {
  BadgeCheck,
  Bell,
  ChevronsUpDown,
  CreditCard,
  LogOut,
  Sparkles,
} from "lucide-react"

import {
  HudAvatar,
  HudAvatarFallback,
  HudAvatarImage,
} from "@/registry/sauce/ui/hud-avatar"
import {
  HudDropdownMenu,
  HudDropdownMenuContent,
  HudDropdownMenuGroup,
  HudDropdownMenuItem,
  HudDropdownMenuLabel,
  HudDropdownMenuSeparator,
  HudDropdownMenuTrigger,
} from "@/registry/sauce/ui/hud-dropdown-menu"
import {
  HudSidebarMenu,
  HudSidebarMenuButton,
  HudSidebarMenuItem,
  useHudSidebar,
} from "@/registry/sauce/ui/hud-sidebar-two"

export function NavUser({
  user,
}: {
  user: {
    name: string
    email: string
    avatar: string
  }
}) {
  const { isMobile } = useHudSidebar()

  return (
    <HudSidebarMenu>
      <HudSidebarMenuItem>
        <HudDropdownMenu>
          <HudDropdownMenuTrigger asChild>
            <HudSidebarMenuButton
              size="lg"
              className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
            >
              <HudAvatar className="h-8 w-8 ">
                <HudAvatarImage src={user.avatar} alt={user.name} />
                <HudAvatarFallback className="">CN</HudAvatarFallback>
              </HudAvatar>
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-medium font-mono text-sm uppercase tracking-[-0.03em]">{user.name}</span>
                <span className="truncate font-mono text-foreground-secondary text-[10px] uppercase tracking-[-0.03em]">{user.email}</span>
              </div>
              <ChevronsUpDown className="ml-auto size-4" />
            </HudSidebarMenuButton>
          </HudDropdownMenuTrigger>
          <HudDropdownMenuContent
            className="w-(--radix-dropdown-menu-trigger-width) min-w-56 "
            side={isMobile ? "bottom" : "right"}
            align="end"
            sideOffset={4}
          >
            <HudDropdownMenuLabel className="p-0 font-normal">
              <div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
                <HudAvatar className="h-8 w-8 ">
                  <HudAvatarImage src={user.avatar} alt={user.name} />
                  <HudAvatarFallback className="">CN</HudAvatarFallback>
                </HudAvatar>
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-medium font-mono text-sm uppercase tracking-[-0.03em]">{user.name}</span>
                  <span className="truncate font-mono text-foreground-secondary text-[10px] uppercase tracking-[-0.03em]">{user.email}</span>
                </div>
              </div>
            </HudDropdownMenuLabel>
            <HudDropdownMenuSeparator />
            <HudDropdownMenuGroup>
              <HudDropdownMenuItem>
                <Sparkles />
                <span className="font-mono text-xs uppercase tracking-[-0.03em]">Upgrade to Pro</span>
              </HudDropdownMenuItem>
            </HudDropdownMenuGroup>
            <HudDropdownMenuSeparator />
            <HudDropdownMenuGroup>
              <HudDropdownMenuItem>
                <BadgeCheck />
                <span className="font-mono text-xs uppercase tracking-[-0.03em]">Account</span>
              </HudDropdownMenuItem>
              <HudDropdownMenuItem>
                <CreditCard />
                <span className="font-mono text-xs uppercase tracking-[-0.03em]">Billing</span>
              </HudDropdownMenuItem>
              <HudDropdownMenuItem>
                <Bell />
                <span className="font-mono text-xs uppercase tracking-[-0.03em]">Notifications</span>
              </HudDropdownMenuItem>
            </HudDropdownMenuGroup>
            <HudDropdownMenuSeparator />
            <HudDropdownMenuItem>
              <LogOut />
              <span className="font-mono text-xs uppercase tracking-[-0.03em]">Log out</span>
            </HudDropdownMenuItem>
          </HudDropdownMenuContent>
        </HudDropdownMenu>
      </HudSidebarMenuItem>
    </HudSidebarMenu>
  )
}
