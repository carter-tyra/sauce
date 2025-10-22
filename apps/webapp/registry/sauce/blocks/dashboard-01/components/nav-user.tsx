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
              <HudAvatar className="border-border h-8 w-8 rounded-none border grayscale">
                <HudAvatarImage
                  src={user.avatar}
                  alt={user.name}
                  className="overflow-visible rounded-none object-cover"
                />
                <HudAvatarFallback className="text-foreground-secondary font-mono text-[11px] tracking-[-0.03em] uppercase">
                  CN
                </HudAvatarFallback>
              </HudAvatar>
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="text-primary/90 truncate font-mono text-[11px] tracking-[-0.03em] uppercase">
                  {user.name}
                </span>
                <span className="text-foreground-secondary truncate font-mono text-[10px] tracking-[-0.03em]">
                  {user.email}
                </span>
              </div>
              <IconDotsVertical className="text-foreground-secondary ml-auto size-4" />
            </HudSidebarMenuButton>
          </HudDropdownMenuTrigger>
          <HudDropdownMenuContent
            className="w-(--radix-dropdown-menu-trigger-width) min-w-56"
            side={isMobile ? "bottom" : "right"}
            align="end"
            sideOffset={4}
          >
            <HudDropdownMenuLabel className="p-0 font-normal">
              <div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
                <HudAvatar className="border-border h-8 w-8 rounded-none border grayscale">
                  <HudAvatarImage
                    src={user.avatar}
                    alt={user.name}
                    className="overflow-visible rounded-none object-cover"
                  />
                  <HudAvatarFallback className="text-foreground-secondary font-mono text-[11px] tracking-[-0.03em] uppercase">
                    CN
                  </HudAvatarFallback>
                </HudAvatar>
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="text-primary/90 truncate font-mono text-[11px] tracking-[-0.03em] uppercase">
                    {user.name}
                  </span>
                  <span className="text-foreground-secondary truncate font-mono text-[10px] tracking-[-0.03em]">
                    {user.email}
                  </span>
                </div>
              </div>
            </HudDropdownMenuLabel>
            <HudDropdownMenuSeparator />
            <HudDropdownMenuGroup>
              <HudDropdownMenuItem className="text-foreground-secondary font-mono text-[11px] tracking-[-0.03em] uppercase">
                <IconUserCircle className="text-foreground-secondary size-4" />
                Account
              </HudDropdownMenuItem>
              <HudDropdownMenuItem className="text-foreground-secondary font-mono text-[11px] tracking-[-0.03em] uppercase">
                <IconCreditCard className="text-foreground-secondary size-4" />
                Billing
              </HudDropdownMenuItem>
              <HudDropdownMenuItem className="text-foreground-secondary font-mono text-[11px] tracking-[-0.03em] uppercase">
                <IconNotification className="text-foreground-secondary size-4" />
                Notifications
              </HudDropdownMenuItem>
            </HudDropdownMenuGroup>
            <HudDropdownMenuSeparator />
            <HudDropdownMenuItem className="text-foreground-secondary font-mono text-[11px] tracking-[-0.03em] uppercase">
              <IconLogout className="text-foreground-secondary size-4" />
              Log out
            </HudDropdownMenuItem>
          </HudDropdownMenuContent>
        </HudDropdownMenu>
      </HudSidebarMenuItem>
    </HudSidebarMenu>
  )
}
