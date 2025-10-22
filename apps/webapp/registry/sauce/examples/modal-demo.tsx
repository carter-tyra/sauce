"use client"

import { useState } from "react"

import { HudButton } from "@/registry/sauce/ui/hud-button"
import { HudModal } from "@/registry/sauce/ui/hud-modal"

export default function ModalDemo() {
  const [open1, setOpen1] = useState(false)
  const [open2, setOpen2] = useState(false)

  return (
    <div className="flex gap-4">
      <HudButton onClick={() => setOpen1(true)} variant="outline">
        Open Modal
      </HudButton>
      <HudButton onClick={() => setOpen2(true)} variant="outline">
        Open with Glow
      </HudButton>

      <HudModal
        open={open1}
        onClose={() => setOpen1(false)}
        title="Confirmation"
        corners
      >
        <p className="font-mono text-sm">Are you sure you want to proceed?</p>
      </HudModal>

      <HudModal
        open={open2}
        onClose={() => setOpen2(false)}
        title="System Alert"
        glow
        footer={
          <div className="flex gap-2">
            <HudButton variant="outline" onClick={() => setOpen2(false)}>
              Cancel
            </HudButton>
            <HudButton onClick={() => setOpen2(false)}>Confirm</HudButton>
          </div>
        }
      >
        <p className="font-mono text-sm">This action requires confirmation.</p>
      </HudModal>
    </div>
  )
}
