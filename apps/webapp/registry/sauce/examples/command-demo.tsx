import {
  Calculator,
  Calendar,
  CreditCard,
  Settings,
  Smile,
  User,
} from "lucide-react"

import {
  HudCommand,
  HudCommandEmpty,
  HudCommandGroup,
  HudCommandInput,
  HudCommandItem,
  HudCommandList,
  HudCommandSeparator,
  HudCommandShortcut,
} from "@/registry/sauce/ui/hud-command"

export default function CommandDemo() {
  return (
    <HudCommand className="rounded-none border shadow-md md:min-w-[450px]">
      <HudCommandInput
        placeholder="Type a command or search..."
        className="text-foreground-secondary font-mono text-xs uppercase"
      />
      <HudCommandList>
        <HudCommandEmpty className="text-destructive font-mono text-xs uppercase">
          No results found.
        </HudCommandEmpty>
        <HudCommandGroup
          heading="Suggestions"
          className="text-primary/90 font-mono text-xs uppercase"
        >
          <HudCommandItem className="text-primary/90 font-mono text-xs">
            <Calendar className="text-foreground-secondary" />
            <span>Calendar</span>
          </HudCommandItem>
          <HudCommandItem className="text-primary/90 font-mono text-xs">
            <Smile className="text-foreground-secondary" />
            <span>Search Emoji</span>
          </HudCommandItem>
          <HudCommandItem
            disabled
            className="text-primary/90 font-mono text-xs"
          >
            <Calculator className="text-foreground-secondary" />
            <span>Calculator</span>
          </HudCommandItem>
        </HudCommandGroup>
        <HudCommandSeparator />
        <HudCommandGroup
          heading="Settings"
          className="text-primary/90 font-mono text-xs uppercase"
        >
          <HudCommandItem className="text-primary/90 font-mono text-xs">
            <User className="text-foreground-secondary" />
            <span>Profile</span>
            <HudCommandShortcut className="text-foreground-secondary font-mono text-xs">
              ⌘P
            </HudCommandShortcut>
          </HudCommandItem>
          <HudCommandItem className="text-primary/90 font-mono text-xs">
            <CreditCard className="text-foreground-secondary" />
            <span>Billing</span>
            <HudCommandShortcut className="text-foreground-secondary font-mono text-xs">
              ⌘B
            </HudCommandShortcut>
          </HudCommandItem>
          <HudCommandItem className="text-primary/90 font-mono text-xs">
            <Settings className="text-foreground-secondary" />
            <span>Settings</span>
            <HudCommandShortcut className="text-foreground-secondary font-mono text-xs">
              ⌘S
            </HudCommandShortcut>
          </HudCommandItem>
        </HudCommandGroup>
      </HudCommandList>
    </HudCommand>
  )
}
