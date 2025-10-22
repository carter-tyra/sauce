"use client"

import { useState } from "react"

import { HudButton } from "@/registry/sauce/ui/hud-button"
import { HudModal } from "@/registry/sauce/ui/hud-modal"

export default function HudModalDemo() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <HudButton onClick={() => setOpen(true)}>Open Modal</HudButton>
      <HudModal
        open={open}
        onClose={() => setOpen(false)}
        title="System Alert"
        corners
        glow
        footer={
          <div className="flex justify-end gap-2">
            <HudButton variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </HudButton>
            <HudButton onClick={() => setOpen(false)}>Confirm</HudButton>
          </div>
        }
      >
        <p className="mb-4">This is a HUD-styled modal dialog.</p>
        <p>It features corner brackets and a retro-futuristic design.</p>
      </HudModal>
    </>
  )
}
