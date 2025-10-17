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
              className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
            >
              <HudAvatar className="h-8 w-8 grayscale rounded-none border border-border">
                <HudAvatarImage src={user.avatar} alt={user.name} className="rounded-none object-cover overflow-visible" />
                <HudAvatarFallback className="text-[11px] font-mono tracking-[-0.03em] text-foreground-secondary uppercase">CN</HudAvatarFallback>
              </HudAvatar>
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate text-[11px] font-brut-bold uppercase tracking-[-0.03em] text-primary/90">{user.name}</span>
                <span className="text-foreground-secondary truncate text-[10px] font-mono tracking-[-0.03em]">
                  {user.email}
                </span>
              </div>
              <IconDotsVertical className="ml-auto size-4 text-foreground-secondary" />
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
                <HudAvatar className="h-8 w-8 grayscale rounded-none border border-border">
                  <HudAvatarImage src={user.avatar} alt={user.name} className="rounded-none object-cover overflow-visible" />
                  <HudAvatarFallback className="text-[11px] font-mono tracking-[-0.03em] text-foreground-secondary uppercase">CN</HudAvatarFallback>
                </HudAvatar>
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate text-[11px] font-brut-bold uppercase tracking-[-0.03em] text-primary/90">{user.name}</span>
                  <span className="text-foreground-secondary truncate text-[10px] font-mono tracking-[-0.03em]">
                    {user.email}
                  </span>
                </div>
              </div>
            </HudDropdownMenuLabel>
            <HudDropdownMenuSeparator />
            <HudDropdownMenuGroup>
              <HudDropdownMenuItem className="text-[11px] font-mono tracking-[-0.03em] text-foreground-secondary uppercase">
                <IconUserCircle className="text-foreground-secondary size-4" />
                Account
              </HudDropdownMenuItem>
              <HudDropdownMenuItem className="text-[11px] font-mono tracking-[-0.03em] text-foreground-secondary uppercase">
                <IconCreditCard className="text-foreground-secondary size-4" />
                Billing
              </HudDropdownMenuItem>
              <HudDropdownMenuItem className="text-[11px] font-mono tracking-[-0.03em] text-foreground-secondary uppercase">
                <IconNotification className="text-foreground-secondary size-4" />
                Notifications
              </HudDropdownMenuItem>
            </HudDropdownMenuGroup>
            <HudDropdownMenuSeparator />
            <HudDropdownMenuItem className="text-[11px] font-mono tracking-[-0.03em] text-foreground-secondary uppercase">
              <IconLogout className="text-foreground-secondary size-4" />
              Log out
            </HudDropdownMenuItem>
          </HudDropdownMenuContent>
        </HudDropdownMenu>
      </HudSidebarMenuItem>
    </HudSidebarMenu>
  )
}
