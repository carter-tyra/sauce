import { HudButton } from "@/registry/sauce/ui/hud-button"
import {
  HudDropdownMenu,
  HudDropdownMenuContent,
  HudDropdownMenuGroup,
  HudDropdownMenuItem,
  HudDropdownMenuLabel,
  HudDropdownMenuPortal,
  HudDropdownMenuSeparator,
  HudDropdownMenuShortcut,
  HudDropdownMenuSub,
  HudDropdownMenuSubContent,
  HudDropdownMenuSubTrigger,
  HudDropdownMenuTrigger,
} from "@/registry/sauce/ui/hud-dropdown-menu"

export default function DropdownMenuDemo() {
  return (
    <HudDropdownMenu>
      <HudDropdownMenuTrigger asChild>
        <HudButton
          variant="outline"
          className="text-foreground-secondary border-border bg-accent border font-mono text-xs uppercase"
        >
          Open
        </HudButton>
      </HudDropdownMenuTrigger>
      <HudDropdownMenuContent className="w-56" align="start">
        <HudDropdownMenuLabel className="text-primary/90 font-mono text-sm uppercase">
          My Account
        </HudDropdownMenuLabel>
        <HudDropdownMenuGroup>
          <HudDropdownMenuItem className="text-foreground-secondary font-mono text-xs tracking-[-0.03em] uppercase">
            Profile
            <HudDropdownMenuShortcut className="font-mono text-xs uppercase">
              ⇧⌘P
            </HudDropdownMenuShortcut>
          </HudDropdownMenuItem>
          <HudDropdownMenuItem className="text-foreground-secondary font-mono text-xs tracking-[-0.03em] uppercase">
            Billing
            <HudDropdownMenuShortcut className="font-mono text-xs uppercase">
              ⌘B
            </HudDropdownMenuShortcut>
          </HudDropdownMenuItem>
          <HudDropdownMenuItem className="text-foreground-secondary font-mono text-xs tracking-[-0.03em] uppercase">
            Settings
            <HudDropdownMenuShortcut className="font-mono text-xs uppercase">
              ⌘S
            </HudDropdownMenuShortcut>
          </HudDropdownMenuItem>
          <HudDropdownMenuItem className="text-foreground-secondary font-mono text-xs tracking-[-0.03em] uppercase">
            Keyboard shortcuts
            <HudDropdownMenuShortcut className="font-mono text-xs uppercase">
              ⌘K
            </HudDropdownMenuShortcut>
          </HudDropdownMenuItem>
        </HudDropdownMenuGroup>
        <HudDropdownMenuSeparator />
        <HudDropdownMenuGroup>
          <HudDropdownMenuItem className="text-foreground-secondary font-mono text-xs tracking-[-0.03em] uppercase">
            Team
          </HudDropdownMenuItem>
          <HudDropdownMenuSub>
            <HudDropdownMenuSubTrigger className="text-foreground-secondary font-mono text-xs tracking-[-0.03em] uppercase">
              Invite users
            </HudDropdownMenuSubTrigger>
            <HudDropdownMenuPortal>
              <HudDropdownMenuSubContent>
                <HudDropdownMenuItem className="text-foreground-secondary font-mono text-xs tracking-[-0.03em] uppercase">
                  Email
                </HudDropdownMenuItem>
                <HudDropdownMenuItem className="text-foreground-secondary font-mono text-xs tracking-[-0.03em] uppercase">
                  Message
                </HudDropdownMenuItem>
                <HudDropdownMenuSeparator />
                <HudDropdownMenuItem className="text-foreground-secondary font-mono text-xs tracking-[-0.03em] uppercase">
                  More...
                </HudDropdownMenuItem>
              </HudDropdownMenuSubContent>
            </HudDropdownMenuPortal>
          </HudDropdownMenuSub>
          <HudDropdownMenuItem className="text-foreground-secondary font-mono text-xs tracking-[-0.03em] uppercase">
            New Team
            <HudDropdownMenuShortcut className="font-mono text-xs uppercase">
              ⌘+T
            </HudDropdownMenuShortcut>
          </HudDropdownMenuItem>
        </HudDropdownMenuGroup>
        <HudDropdownMenuSeparator />
        <HudDropdownMenuItem className="text-foreground-secondary font-mono text-xs tracking-[-0.03em] uppercase">
          GitHub
        </HudDropdownMenuItem>
        <HudDropdownMenuItem className="text-foreground-secondary font-mono text-xs tracking-[-0.03em] uppercase">
          Support
        </HudDropdownMenuItem>
        <HudDropdownMenuItem disabled className="font-mono text-xs uppercase">
          API
        </HudDropdownMenuItem>
        <HudDropdownMenuSeparator />
        <HudDropdownMenuItem className="text-foreground-secondary font-mono text-xs tracking-[-0.03em] uppercase">
          Log out
          <HudDropdownMenuShortcut className="font-mono text-xs uppercase">
            ⇧⌘Q
          </HudDropdownMenuShortcut>
        </HudDropdownMenuItem>
      </HudDropdownMenuContent>
    </HudDropdownMenu>
  )
}
