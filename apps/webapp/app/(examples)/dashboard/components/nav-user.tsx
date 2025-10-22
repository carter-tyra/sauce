"use client"

import {
  IconCreditCard,
  IconDotsVertical,
  IconLogout,
  IconNotification,
  IconUserCircle,
} from "@tabler/icons-react"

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
              className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground text-foreground-secondary font-mono tracking-[-0.03em] text-xs"
            >
              <HudAvatar className="h-8 w-8 grayscale">
                <HudAvatarImage src={user.avatar} alt={user.name} />
                <HudAvatarFallback className="">CN</HudAvatarFallback>
              </HudAvatar>
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-mono text-primary/90">{user.name}</span>
                <span className="text-foreground-secondary truncate text-xs font-mono">
                  {user.email}
                </span>
              </div>
              <IconDotsVertical className="ml-auto size-4 text-foreground-secondary" />
            </HudSidebarMenuButton>
          </HudDropdownMenuTrigger>
          <HudDropdownMenuContent
            className="w-(--hud-dropdown-menu-trigger-width) min-w-56 "
            side={isMobile ? "bottom" : "right"}
            align="end"
            sideOffset={4}
          >
            <HudDropdownMenuLabel className="p-0 font-normal">
              <div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
                <HudAvatar className="h-8 w-8 rounded-none grayscale">
                  <HudAvatarImage src={user.avatar} alt={user.name} />
                  <HudAvatarFallback className="rounded-none font-mono uppercase tracking-[-0.03em] text-xs">CN</HudAvatarFallback>
                </HudAvatar>
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-mono text-primary/90">{user.name}</span>
                  <span className="text-foreground-secondary truncate text-xs">
                    {user.email}
                  </span>
                </div>
              </div>
            </HudDropdownMenuLabel>
            <HudDropdownMenuSeparator />
            <HudDropdownMenuGroup>
              <HudDropdownMenuItem className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs">
                <IconUserCircle className="text-foreground-secondary" />
                Account
              </HudDropdownMenuItem>
              <HudDropdownMenuItem className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs">
                <IconCreditCard className="text-foreground-secondary" />
                Billing
              </HudDropdownMenuItem>
              <HudDropdownMenuItem className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs">
                <IconNotification className="text-foreground-secondary" />
                Notifications
              </HudDropdownMenuItem>
            </HudDropdownMenuGroup>
            <HudDropdownMenuSeparator />
            <HudDropdownMenuItem className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs">
              <IconLogout className="text-foreground-secondary" />
              Log out
            </HudDropdownMenuItem>
          </HudDropdownMenuContent>
        </HudDropdownMenu>
      </HudSidebarMenuItem>
    </HudSidebarMenu>
  )
}