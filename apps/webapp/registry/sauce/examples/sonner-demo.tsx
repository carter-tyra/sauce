"use client"

import { toast } from "sonner"

import { HudButton } from "@/registry/sauce/ui/hud-button"

export default function SonnerDemo() {
  return (
    <HudButton
      variant="hologram"
      className="text-foreground-secondary border-border w-full border font-mono text-xs tracking-[-0.03em]"
      onClick={() =>
        toast("Event has been created", {
          description: "Sunday, December 03, 2023 at 9:00 AM",
          action: {
            label: "Undo",
            onClick: () => console.log("Undo"),
          },
        })
      }
    >
      Show Toast
    </HudButton>
  )
}
