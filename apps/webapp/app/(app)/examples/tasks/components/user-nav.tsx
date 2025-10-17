import {
  HudAvatar,
  HudAvatarFallback,
  HudAvatarImage,
} from "@/registry/sauce/ui/hud-avatar"
import { HudButton } from "@/registry/sauce/ui/hud-button"
import {
  HudDropdownMenu,
  HudDropdownMenuContent,
  HudDropdownMenuGroup,
  HudDropdownMenuItem,
  HudDropdownMenuLabel,
  HudDropdownMenuSeparator,
  HudDropdownMenuShortcut,
  HudDropdownMenuTrigger,
} from "@/registry/sauce/ui/hud-dropdown-menu"

export function UserNav() {
  return (
    <HudDropdownMenu>
      <HudDropdownMenuTrigger asChild>
        <HudButton variant="ghost" className="relative h-8 w-8 text-foreground-secondary font-mono tracking-[-0.03em] uppercase">
          <HudAvatar className="h-9 w-9 rounded-none border border-border">
            <HudAvatarImage src="/avatars/03.png" alt="@shadcn" />
            <HudAvatarFallback className="text-foreground-secondary font-mono tracking-[-0.03em] uppercase">SC</HudAvatarFallback>
          </HudAvatar>
        </HudButton>
      </HudDropdownMenuTrigger>
      <HudDropdownMenuContent className="w-56" align="end" forceMount>
        <HudDropdownMenuLabel className="font-normal text-foreground-secondary font-mono tracking-[-0.03em] uppercase">
          <div className="flex flex-col space-y-1">
            <p className="text-sm leading-none font-medium text-foreground-secondary font-mono tracking-[-0.03em] uppercase">shadcn</p>
            <p className="text-foreground-secondary font-mono tracking-[-0.03em] uppercase text-xs leading-none">
              m@example.com
            </p>
          </div>
        </HudDropdownMenuLabel>
        <HudDropdownMenuSeparator />
        <HudDropdownMenuGroup>
          <HudDropdownMenuItem className="text-foreground-secondary font-mono tracking-[-0.03em] uppercase">
            Profile
            <HudDropdownMenuShortcut className="text-foreground-secondary font-mono tracking-[-0.03em] uppercase">⇧⌘P</HudDropdownMenuShortcut>
          </HudDropdownMenuItem>
          <HudDropdownMenuItem className="text-foreground-secondary font-mono tracking-[-0.03em] uppercase">
            Billing
            <HudDropdownMenuShortcut className="text-foreground-secondary font-mono tracking-[-0.03em] uppercase">⌘B</HudDropdownMenuShortcut>
          </HudDropdownMenuItem>
          <HudDropdownMenuItem className="text-foreground-secondary font-mono tracking-[-0.03em] uppercase">
            Settings
            <HudDropdownMenuShortcut className="text-foreground-secondary font-mono tracking-[-0.03em] uppercase">⌘S</HudDropdownMenuShortcut>
          </HudDropdownMenuItem>
          <HudDropdownMenuItem className="text-foreground-secondary font-mono tracking-[-0.03em] uppercase">New Team</HudDropdownMenuItem>
        </HudDropdownMenuGroup>
        <HudDropdownMenuSeparator />
        <HudDropdownMenuItem className="text-foreground-secondary font-mono tracking-[-0.03em] uppercase">
          Log out
          <HudDropdownMenuShortcut className="text-foreground-secondary font-mono tracking-[-0.03em] uppercase">⇧⌘Q</HudDropdownMenuShortcut>
        </HudDropdownMenuItem>
      </HudDropdownMenuContent>
    </HudDropdownMenu>
  )
}
