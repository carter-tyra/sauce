"use client"

import { HudButton } from "@/registry/sauce/ui/hud-button"
import { HudInput } from "@/registry/sauce/ui/hud-input"
import { HudLabel } from "@/registry/sauce/ui/hud-label"
import {
  HudSheet,
  HudSheetClose,
  HudSheetContent,
  HudSheetDescription,
  HudSheetFooter,
  HudSheetHeader,
  HudSheetTitle,
  HudSheetTrigger,
} from "@/registry/sauce/ui/hud-sheet"

const SHEET_SIDES = ["top", "right", "bottom", "left"] as const

type SheetSide = (typeof SHEET_SIDES)[number]

export default function SheetSide() {
  return (
    <div className="grid grid-cols-2 gap-2">
      {SHEET_SIDES.map((side) => (
        <HudSheet key={side}>
          <HudSheetTrigger asChild>
            <HudButton
              variant="hologram"
              className="text-foreground-secondary border-border w-full border font-mono text-xs tracking-[-0.03em]"
            >
              {side}
            </HudButton>
          </HudSheetTrigger>
          <HudSheetContent side={side}>
            <HudSheetHeader>
              <HudSheetTitle className="text-primary/90 font-mono text-sm tracking-[-0.03em]">
                Edit profile
              </HudSheetTitle>
              <HudSheetDescription className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                Make changes to your profile here. Click save when you're done.
              </HudSheetDescription>
            </HudSheetHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <HudLabel
                  htmlFor="name"
                  className="text-primary/70 text-right text-xs tracking-[-0.03em]"
                >
                  Name
                </HudLabel>
                <HudInput
                  id="name"
                  value="Pedro Duarte"
                  className="text-foreground-secondary placeholder:text-foreground-secondary col-span-3 font-mono text-xs tracking-[-0.03em] placeholder:text-xs"
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <HudLabel
                  htmlFor="username"
                  className="text-primary/70 text-right text-xs tracking-[-0.03em]"
                >
                  Username
                </HudLabel>
                <HudInput
                  id="username"
                  value="@peduarte"
                  className="text-foreground-secondary placeholder:text-foreground-secondary col-span-3 font-mono text-xs tracking-[-0.03em] placeholder:text-xs"
                />
              </div>
            </div>
            <HudSheetFooter>
              <HudSheetClose asChild>
                <HudButton
                  type="submit"
                  variant="hologram"
                  className="text-foreground-secondary border-border w-full border font-mono text-xs tracking-[-0.03em]"
                >
                  Save changes
                </HudButton>
              </HudSheetClose>
            </HudSheetFooter>
          </HudSheetContent>
        </HudSheet>
      ))}
    </div>
  )
}
