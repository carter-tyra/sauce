"use client"

import * as React from "react"
import {
  BadgeCheckIcon,
  BellIcon,
  ChevronsUpDownIcon,
  CreditCardIcon,
  LogOut,
  LogOutIcon,
  MoreHorizontalIcon,
  PencilIcon,
  Settings2Icon,
  ShareIcon,
  SparklesIcon,
  TrashIcon,
  UserIcon,
} from "lucide-react"

import {
  HudAvatar,
  HudAvatarFallback,
  HudAvatarImage,
} from "@/registry/sauce/ui/hud-avatar"
import { HudButton } from "@/registry/sauce/ui/hud-button"
import {
  HudDropdownMenu,
  HudDropdownMenuCheckboxItem,
  HudDropdownMenuContent,
  HudDropdownMenuGroup,
  HudDropdownMenuItem,
  HudDropdownMenuLabel,
  HudDropdownMenuPortal,
  HudDropdownMenuRadioGroup,
  HudDropdownMenuRadioItem,
  HudDropdownMenuSeparator,
  HudDropdownMenuShortcut,
  HudDropdownMenuSub,
  HudDropdownMenuSubContent,
  HudDropdownMenuSubTrigger,
  HudDropdownMenuTrigger,
} from "@/registry/sauce/ui/hud-dropdown-menu"

export function DropdownMenuDemo() {
  return (
    <div className="flex flex-wrap items-start gap-4">
      <HudDropdownMenuSimple />
      <HudDropdownMenuCheckboxes />
      <HudDropdownMenuRadioGroupDemo />
      <HudDropdownMenuWithAvatar />
      <HudDropdownMenuAvatarOnly />
      <HudDropdownMenuIconColor />
    </div>
  )
}

function HudDropdownMenuSimple() {
  return (
    <HudDropdownMenu>
      <HudDropdownMenuTrigger asChild>
        <HudButton variant="outline">Open</HudButton>
      </HudDropdownMenuTrigger>
      <HudDropdownMenuContent align="start" className="w-56">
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
            <HudDropdownMenuPortal>
              <HudDropdownMenuSubContent>
                <HudDropdownMenuItem>Email</HudDropdownMenuItem>
                <HudDropdownMenuItem>Message</HudDropdownMenuItem>
                <HudDropdownMenuSeparator />
                <HudDropdownMenuItem>More...</HudDropdownMenuItem>
              </HudDropdownMenuSubContent>
            </HudDropdownMenuPortal>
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

function HudDropdownMenuCheckboxes() {
  const [showStatusBar, setShowStatusBar] = React.useState(true)
  const [showActivityBar, setShowActivityBar] = React.useState(false)
  const [showPanel, setShowPanel] = React.useState(false)

  return (
    <HudDropdownMenu>
      <HudDropdownMenuTrigger asChild>
        <HudButton variant="outline">Checkboxes</HudButton>
      </HudDropdownMenuTrigger>
      <HudDropdownMenuContent align="start" className="w-56">
        <HudDropdownMenuGroup>
          <HudDropdownMenuLabel>Account</HudDropdownMenuLabel>
          <HudDropdownMenuItem>
            <UserIcon /> Profile
          </HudDropdownMenuItem>
          <HudDropdownMenuItem>
            <CreditCardIcon /> Billing
          </HudDropdownMenuItem>
          <HudDropdownMenuItem>
            <Settings2Icon /> Settings
          </HudDropdownMenuItem>
        </HudDropdownMenuGroup>
        <HudDropdownMenuSeparator />
        <HudDropdownMenuGroup>
          <HudDropdownMenuLabel>Appearance</HudDropdownMenuLabel>
          <HudDropdownMenuCheckboxItem
            checked={showStatusBar}
            onCheckedChange={setShowStatusBar}
          >
            Status Bar
          </HudDropdownMenuCheckboxItem>
          <HudDropdownMenuCheckboxItem
            checked={showActivityBar}
            onCheckedChange={setShowActivityBar}
            disabled
          >
            Activity Bar
          </HudDropdownMenuCheckboxItem>
          <HudDropdownMenuCheckboxItem
            checked={showPanel}
            onCheckedChange={setShowPanel}
          >
            Panel
          </HudDropdownMenuCheckboxItem>
        </HudDropdownMenuGroup>
        <HudDropdownMenuSeparator />
        <HudDropdownMenuGroup>
          <HudDropdownMenuItem>
            <LogOutIcon /> Sign Out
          </HudDropdownMenuItem>
        </HudDropdownMenuGroup>
      </HudDropdownMenuContent>
    </HudDropdownMenu>
  )
}

function HudDropdownMenuRadioGroupDemo() {
  const [position, setPosition] = React.useState("bottom")

  return (
    <HudDropdownMenu>
      <HudDropdownMenuTrigger asChild>
        <HudButton variant="outline">Radio Group</HudButton>
      </HudDropdownMenuTrigger>
      <HudDropdownMenuContent align="start" className="w-56">
        <HudDropdownMenuLabel inset>Panel Position</HudDropdownMenuLabel>
        <HudDropdownMenuGroup>
          <HudDropdownMenuRadioGroup value={position} onValueChange={setPosition}>
            <HudDropdownMenuRadioItem value="top">Top</HudDropdownMenuRadioItem>
            <HudDropdownMenuRadioItem value="bottom">Bottom</HudDropdownMenuRadioItem>
            <HudDropdownMenuRadioItem value="right" disabled>
              Right
            </HudDropdownMenuRadioItem>
          </HudDropdownMenuRadioGroup>
        </HudDropdownMenuGroup>
      </HudDropdownMenuContent>
    </HudDropdownMenu>
  )
}

function HudDropdownMenuWithAvatar() {
  return (
    <HudDropdownMenu>
      <HudDropdownMenuTrigger asChild>
        <HudButton
          variant="outline"
          className="h-12 justify-start px-2 md:max-w-[200px]"
        >
          <HudAvatar>
            <HudAvatarImage src="https://github.com/shadcn.png" alt="Shadcn" />
            <HudAvatarFallback className="">CN</HudAvatarFallback>
          </HudAvatar>
          <div className="grid flex-1 text-left text-sm leading-tight">
            <span className="truncate font-semibold">shadcn</span>
            <span className="text-muted-foreground truncate text-xs">
              shadcn@example.com
            </span>
          </div>
          <ChevronsUpDownIcon className="text-muted-foreground ml-auto" />
        </HudButton>
      </HudDropdownMenuTrigger>
      <HudDropdownMenuContent
        className="w-(--radix-dropdown-menu-trigger-width) min-w-56"
        align="start"
      >
        <HudDropdownMenuLabel className="p-0 font-normal">
          <div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
            <HudAvatar>
              <HudAvatarImage src="https://github.com/shadcn.png" alt="Shadcn" />
              <HudAvatarFallback className="">CN</HudAvatarFallback>
            </HudAvatar>
            <div className="grid flex-1 text-left text-sm leading-tight">
              <span className="truncate font-semibold">shadcn</span>
              <span className="text-muted-foreground truncate text-xs">
                shadcn@example.com
              </span>
            </div>
          </div>
        </HudDropdownMenuLabel>
        <HudDropdownMenuSeparator />
        <HudDropdownMenuGroup>
          <HudDropdownMenuItem>
            <SparklesIcon />
            Upgrade to Pro
          </HudDropdownMenuItem>
        </HudDropdownMenuGroup>
        <HudDropdownMenuSeparator />
        <HudDropdownMenuGroup>
          <HudDropdownMenuItem>
            <BadgeCheckIcon />
            Account
          </HudDropdownMenuItem>
          <HudDropdownMenuItem>
            <CreditCardIcon />
            Billing
          </HudDropdownMenuItem>
          <HudDropdownMenuItem>
            <BellIcon />
            Notifications
          </HudDropdownMenuItem>
        </HudDropdownMenuGroup>
        <HudDropdownMenuSeparator />
        <HudDropdownMenuItem>
          <LogOut />
          Sign Out
        </HudDropdownMenuItem>
      </HudDropdownMenuContent>
    </HudDropdownMenu>
  )
}

function HudDropdownMenuAvatarOnly() {
  return (
    <HudDropdownMenu>
      <HudDropdownMenuTrigger asChild>
        <HudButton
          variant="outline"
          className="size-8  border-none p-0"
        >
          <HudAvatar>
            <HudAvatarImage src="https://github.com/leerob.png" alt="leerob" />
            <HudAvatarFallback className="">LR</HudAvatarFallback>
          </HudAvatar>
        </HudButton>
      </HudDropdownMenuTrigger>
      <HudDropdownMenuContent
        className="w-(--radix-dropdown-menu-trigger-width) min-w-56"
        align="start"
      >
        <HudDropdownMenuLabel className="p-0 font-normal">
          <div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
            <HudAvatar>
              <HudAvatarImage src="https://github.com/leerob.png" alt="leerob" />
              <HudAvatarFallback className="">LR</HudAvatarFallback>
            </HudAvatar>
            <div className="grid flex-1 text-left text-sm leading-tight">
              <span className="truncate font-semibold">leerob</span>
              <span className="text-muted-foreground truncate text-xs">
                leerob@example.com
              </span>
            </div>
          </div>
        </HudDropdownMenuLabel>
        <HudDropdownMenuSeparator />
        <HudDropdownMenuGroup>
          <HudDropdownMenuItem>
            <SparklesIcon />
            Upgrade to Pro
          </HudDropdownMenuItem>
        </HudDropdownMenuGroup>
        <HudDropdownMenuSeparator />
        <HudDropdownMenuGroup>
          <HudDropdownMenuItem>
            <BadgeCheckIcon />
            Account
          </HudDropdownMenuItem>
          <HudDropdownMenuItem>
            <CreditCardIcon />
            Billing
          </HudDropdownMenuItem>
          <HudDropdownMenuItem>
            <BellIcon />
            Notifications
          </HudDropdownMenuItem>
        </HudDropdownMenuGroup>
        <HudDropdownMenuSeparator />
        <HudDropdownMenuItem>
          <LogOut />
          Sign Out
        </HudDropdownMenuItem>
      </HudDropdownMenuContent>
    </HudDropdownMenu>
  )
}

function HudDropdownMenuIconColor() {
  return (
    <HudDropdownMenu>
      <HudDropdownMenuTrigger asChild>
        <HudButton variant="ghost" size="icon">
          <MoreHorizontalIcon />
          <span className="sr-only">Toggle menu</span>
        </HudButton>
      </HudDropdownMenuTrigger>
      <HudDropdownMenuContent align="start">
        <HudDropdownMenuGroup className="*:data-[slot=dropdown-menu-item]:[&>svg]:text-muted-foreground">
          <HudDropdownMenuItem>
            <PencilIcon />
            Edit
          </HudDropdownMenuItem>
          <HudDropdownMenuItem>
            <ShareIcon />
            Share
          </HudDropdownMenuItem>
          <HudDropdownMenuSeparator />
          <HudDropdownMenuItem variant="destructive">
            <TrashIcon />
            Delete
          </HudDropdownMenuItem>
        </HudDropdownMenuGroup>
      </HudDropdownMenuContent>
    </HudDropdownMenu>
  )
}
