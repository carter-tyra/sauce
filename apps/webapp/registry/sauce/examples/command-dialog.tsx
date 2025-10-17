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
      <p className="text-muted-foreground text-sm">
        Press{" "}
        <kbd className="bg-muted text-muted-foreground pointer-events-none inline-flex h-5 items-center gap-1 rounded border px-1.5 font-mono text-[10px] font-medium opacity-100 select-none">
          <span className="text-xs">⌘</span>J
        </kbd>
      </p>
      <HudCommandDialog open={open} onOpenChange={setOpen}>
        <HudCommandInput placeholder="Type a command or search..." />
        <HudCommandList>
          <HudCommandEmpty>No results found.</HudCommandEmpty>
          <HudCommandGroup heading="Suggestions">
            <HudCommandItem>
              <Calendar />
              <span>HudCalendar</span>
            </HudCommandItem>
            <HudCommandItem>
              <Smile />
              <span>Search Emoji</span>
            </HudCommandItem>
            <HudCommandItem>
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
      </HudCommandDialog>
    </>
  )
}
