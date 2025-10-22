"use client"

import * as React from "react"
import {
  Calculator,
  Calendar,
  CreditCard,
  Settings,
  Smile,
  User,
} from "lucide-react"

import {
  HudCommandDialog,
  HudCommandEmpty,
  HudCommandGroup,
  HudCommandInput,
  HudCommandItem,
  HudCommandList,
  HudCommandSeparator,
  HudCommandShortcut,
} from "@/registry/sauce/ui/hud-command"

export default function CommandDialogDemo() {
  const [open, setOpen] = React.useState(false)

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "j" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setOpen((open) => !open)
      }
    }

    document.addEventListener("keydown", down)
    return () => document.removeEventListener("keydown", down)
  }, [])

  return (
    <>
      <p className="text-foreground-secondary font-mono text-xs">
        Press{" "}
        <kbd className="bg-muted text-muted-foreground pointer-events-none inline-flex h-5 items-center gap-1 rounded border px-1.5 font-mono text-[10px] font-medium opacity-100 select-none">
          <span className="text-foreground-secondary font-mono text-xs">⌘</span>
          J
        </kbd>
      </p>
      <HudCommandDialog open={open} onOpenChange={setOpen}>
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
            <HudCommandItem className="text-foreground-secondary font-mono text-xs">
              <Calendar />
              <span>Calendar</span>
            </HudCommandItem>
            <HudCommandItem className="text-foreground-secondary font-mono text-xs">
              <Smile />
              <span>Search Emoji</span>
            </HudCommandItem>
            <HudCommandItem className="text-foreground-secondary font-mono text-xs">
              <Calculator />
              <span>Calculator</span>
            </HudCommandItem>
          </HudCommandGroup>
          <HudCommandSeparator />
          <HudCommandGroup
            heading="Settings"
            className="text-primary/90 font-mono text-xs uppercase"
          >
            <HudCommandItem className="text-foreground-secondary font-mono text-xs">
              <User />
              <span>Profile</span>
              <HudCommandShortcut className="text-foreground-secondary font-mono text-xs">
                ⌘P
              </HudCommandShortcut>
            </HudCommandItem>
            <HudCommandItem className="text-foreground-secondary font-mono text-xs">
              <CreditCard />
              <span>Billing</span>
              <HudCommandShortcut className="text-foreground-secondary font-mono text-xs">
                ⌘B
              </HudCommandShortcut>
            </HudCommandItem>
            <HudCommandItem className="text-foreground-secondary font-mono text-xs">
              <Settings />
              <span>Settings</span>
              <HudCommandShortcut className="text-foreground-secondary font-mono text-xs">
                ⌘S
              </HudCommandShortcut>
            </HudCommandItem>
          </HudCommandGroup>
        </HudCommandList>
      </HudCommandDialog>
    </>
  )
}
