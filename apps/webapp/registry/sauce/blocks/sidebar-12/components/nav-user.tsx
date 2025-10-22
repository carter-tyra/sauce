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
              className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
            >
              <HudAvatar className="h-8 w-8 rounded-none grayscale">
                <HudAvatarImage src={user.avatar} alt={user.name} />
                <HudAvatarFallback className="">CN</HudAvatarFallback>
              </HudAvatar>
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-medium">{user.name}</span>
                <span className="truncate text-xs">{user.email}</span>
              </div>
              <ChevronsUpDown className="ml-auto size-4" />
            </HudSidebarMenuButton>
          </HudDropdownMenuTrigger>
          <HudDropdownMenuContent
            className="text-foreground-secondary w-(--radix-dropdown-menu-trigger-width) min-w-56 font-mono text-xs tracking-[-0.03em]"
            side={isMobile ? "bottom" : "right"}
            align="start"
            sideOffset={4}
          >
            <HudDropdownMenuLabel className="p-0 font-normal">
              <div className="text-foreground-secondary flex items-center gap-2 px-1 py-1.5 text-left font-mono text-xs tracking-[-0.03em]">
                <HudAvatar className="h-8 w-8 rounded-none grayscale">
                  <HudAvatarImage src={user.avatar} alt={user.name} />
                  <HudAvatarFallback className="text-foreground-secondary rounded-none font-mono text-xs tracking-[-0.03em] grayscale">
                    CN
                  </HudAvatarFallback>
                </HudAvatar>
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="text-foreground-secondary truncate font-mono text-xs tracking-[-0.03em]">
                    {user.name}
                  </span>
                  <span className="text-foreground-secondary truncate font-mono text-xs tracking-[-0.03em]">
                    {user.email}
                  </span>
                </div>
              </div>
            </HudDropdownMenuLabel>
            <HudDropdownMenuSeparator className="text-foreground-secondary" />
            <HudDropdownMenuGroup>
              <HudDropdownMenuItem className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                <Sparkles className="text-foreground-secondary text-xs tracking-[-0.03em]" />
                Upgrade to Pro
              </HudDropdownMenuItem>
            </HudDropdownMenuGroup>
            <HudDropdownMenuSeparator />
            <HudDropdownMenuGroup>
              <HudDropdownMenuItem className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                <BadgeCheck className="text-foreground-secondary text-xs tracking-[-0.03em]" />
                Account
              </HudDropdownMenuItem>
              <HudDropdownMenuItem className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                <CreditCard className="text-foreground-secondary text-xs tracking-[-0.03em]" />
                Billing
              </HudDropdownMenuItem>
              <HudDropdownMenuItem className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                <Bell className="text-foreground-secondary text-xs tracking-[-0.03em]" />
                Notifications
              </HudDropdownMenuItem>
            </HudDropdownMenuGroup>
            <HudDropdownMenuSeparator />
            <HudDropdownMenuItem className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
              <LogOut className="text-foreground-secondary text-xs tracking-[-0.03em]" />
              Log out
            </HudDropdownMenuItem>
          </HudDropdownMenuContent>
        </HudDropdownMenu>
      </HudSidebarMenuItem>
    </HudSidebarMenu>
  )
}
