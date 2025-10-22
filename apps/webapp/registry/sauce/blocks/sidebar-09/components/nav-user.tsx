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
              className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground md:h-8 md:p-0"
            >
              <HudAvatar className="h-8 w-8 rounded-none">
                <HudAvatarImage src={user.avatar} alt={user.name} />
                <HudAvatarFallback className="rounded-none">
                  CN
                </HudAvatarFallback>
              </HudAvatar>
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="text-foreground-secondary truncate font-mono text-sm tracking-[-0.03em]">
                  {user.name}
                </span>
                <span className="text-foreground-secondary truncate font-mono text-xs tracking-[-0.03em]">
                  {user.email}
                </span>
              </div>
              <ChevronsUpDown className="text-foreground-secondary ml-auto size-4 text-xs tracking-[-0.03em]" />
            </HudSidebarMenuButton>
          </HudDropdownMenuTrigger>
          <HudDropdownMenuContent
            className="text-foreground-secondary w-(--radix-dropdown-menu-trigger-width) min-w-56 font-mono text-xs tracking-[-0.03em]"
            side={isMobile ? "bottom" : "right"}
            align="end"
            sideOffset={4}
          >
            <HudDropdownMenuLabel className="p-0 font-normal">
              <div className="text-foreground-secondary flex items-center gap-2 px-1 py-1.5 text-left font-mono text-xs tracking-[-0.03em]">
                <HudAvatar className="h-8 w-8 rounded-none">
                  <HudAvatarImage src={user.avatar} alt={user.name} />
                  <HudAvatarFallback className="rounded-none">
                    CN
                  </HudAvatarFallback>
                </HudAvatar>
                <div className="grid flex-1 text-left leading-tight">
                  <span className="text-foreground-secondary truncate font-mono text-sm tracking-[-0.03em]">
                    {user.name}
                  </span>
                  <span className="text-foreground-secondary truncate font-mono text-xs tracking-[-0.03em]">
                    {user.email}
                  </span>
                </div>
              </div>
            </HudDropdownMenuLabel>
            <HudDropdownMenuSeparator />
            <HudDropdownMenuGroup>
              <HudDropdownMenuItem>
                <Sparkles className="text-foreground-secondary tracking-[-0.03em]" />
                Upgrade to Pro
              </HudDropdownMenuItem>
            </HudDropdownMenuGroup>
            <HudDropdownMenuSeparator />
            <HudDropdownMenuGroup>
              <HudDropdownMenuItem>
                <BadgeCheck className="text-foreground-secondary tracking-[-0.03em]" />
                Account
              </HudDropdownMenuItem>
              <HudDropdownMenuItem>
                <CreditCard className="text-foreground-secondary tracking-[-0.03em]" />
                Billing
              </HudDropdownMenuItem>
              <HudDropdownMenuItem>
                <Bell className="text-foreground-secondary tracking-[-0.03em]" />
                Notifications
              </HudDropdownMenuItem>
            </HudDropdownMenuGroup>
            <HudDropdownMenuSeparator />
            <HudDropdownMenuItem>
              <LogOut className="text-foreground-secondary tracking-[-0.03em]" />
              Log out
            </HudDropdownMenuItem>
          </HudDropdownMenuContent>
        </HudDropdownMenu>
      </HudSidebarMenuItem>
    </HudSidebarMenu>
  )
}
