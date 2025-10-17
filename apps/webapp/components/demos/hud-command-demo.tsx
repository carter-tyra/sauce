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
    HudCommandDialog,
    HudCommandEmpty,
    HudCommandGroup,
    HudCommandInput,
    HudCommandItem,
    HudCommandList,
    HudCommandSeparator,
    HudCommandShortcut,
  } from "@/registry/sauce/ui/hud-command"
  
  export function HudCommandDemo() {
    return (
      <HudCommand className=" border shadow-md md:min-w-[450px]">
        <HudCommandInput placeholder="Type a HudCommand or search..." />
        <HudCommandList>
          <HudCommandEmpty>No results found.</HudCommandEmpty>
          <HudCommandGroup heading="Suggestions">
            <HudCommandItem>
              <Calendar />
              <span>Calendar</span>
            </HudCommandItem>
            <HudCommandItem>
              <Smile />
              <span>Search Emoji</span>
            </HudCommandItem>
            <HudCommandItem disabled>
              <Calculator />
              <span>Calculator</span>
            </HudCommandItem>
          </HudCommandGroup>
          <HudCommandSeparator />
          <HudCommandGroup heading="Settings">
            <HudCommandItem>
              <User />
              <span>Profile</span>
              <HudCommandShortcut>⌘P</HudCommandShortcut>
            </HudCommandItem>
            <HudCommandItem>
              <CreditCard />
              <span>Billing</span>
              <HudCommandShortcut>⌘B</HudCommandShortcut>
            </HudCommandItem>
            <HudCommandItem>
              <Settings />
              <span>Settings</span>
              <HudCommandShortcut>⌘S</HudCommandShortcut>
            </HudCommandItem>
          </HudCommandGroup>
        </HudCommandList>
      </HudCommand>
    )
  }
  