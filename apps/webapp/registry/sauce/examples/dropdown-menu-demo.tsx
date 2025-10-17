import { HudButton } from "@/registry/sauce/ui/hud-button"
import {
  HudDropdownMenu,
  HudDropdownMenuContent,
  HudDropdownMenuGroup,
  HudDropdownMenuItem,
  HudDropdownMenuLabel,
  DropdownMenuPortal,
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
        <HudButton variant="outline">Open</HudButton>
      </HudDropdownMenuTrigger>
      <HudDropdownMenuContent className="w-56" align="start">
        <HudDropdownMenuLabel>My Account</HudDropdownMenuLabel>
        <HudDropdownMenuGroup>
          <HudDropdownMenuItem>
            Profile
            <HudDropdownMenuShortcut>⇧⌘P</HudDropdownMenuShortcut>
          </HudDropdownMenuItem>
          <HudDropdownMenuItem>
            Billing
            <HudDropdownMenuShortcut>⌘B</HudDropdownMenuShortcut>
          </HudDropdownMenuItem>
          <HudDropdownMenuItem>
            Settings
            <HudDropdownMenuShortcut>⌘S</HudDropdownMenuShortcut>
          </HudDropdownMenuItem>
          <HudDropdownMenuItem>
            Keyboard shortcuts
            <HudDropdownMenuShortcut>⌘K</HudDropdownMenuShortcut>
          </HudDropdownMenuItem>
        </HudDropdownMenuGroup>
        <HudDropdownMenuSeparator />
        <HudDropdownMenuGroup>
          <HudDropdownMenuItem>Team</HudDropdownMenuItem>
          <HudDropdownMenuSub>
            <HudDropdownMenuSubTrigger>Invite users</HudDropdownMenuSubTrigger>
            <DropdownMenuPortal>
              <HudDropdownMenuSubContent>
                <HudDropdownMenuItem>Email</HudDropdownMenuItem>
                <HudDropdownMenuItem>Message</HudDropdownMenuItem>
                <HudDropdownMenuSeparator />
                <HudDropdownMenuItem>More...</HudDropdownMenuItem>
              </HudDropdownMenuSubContent>
            </DropdownMenuPortal>
          </HudDropdownMenuSub>
          <HudDropdownMenuItem>
            New Team
            <HudDropdownMenuShortcut>⌘+T</HudDropdownMenuShortcut>
          </HudDropdownMenuItem>
        </HudDropdownMenuGroup>
        <HudDropdownMenuSeparator />
        <HudDropdownMenuItem>GitHub</HudDropdownMenuItem>
        <HudDropdownMenuItem>Support</HudDropdownMenuItem>
        <HudDropdownMenuItem disabled>API</HudDropdownMenuItem>
        <HudDropdownMenuSeparator />
        <HudDropdownMenuItem>
          Log out
          <HudDropdownMenuShortcut>⇧⌘Q</HudDropdownMenuShortcut>
        </HudDropdownMenuItem>
      </HudDropdownMenuContent>
    </HudDropdownMenu>
  )
}
