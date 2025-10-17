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
            <HudButton variant="outline">{side}</HudButton>
          </HudSheetTrigger>
          <HudSheetContent side={side}>
            <HudSheetHeader>
              <HudSheetTitle>Edit profile</HudSheetTitle>
              <HudSheetDescription>
                Make changes to your profile here. Click save when you're done.
              </HudSheetDescription>
            </HudSheetHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <HudLabel htmlFor="name" className="text-right">
                  Name
                </HudLabel>
                <HudInput id="name" value="Pedro Duarte" className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <HudLabel htmlFor="username" className="text-right">
                  Username
                </HudLabel>
                <HudInput id="username" value="@peduarte" className="col-span-3" />
              </div>
            </div>
            <HudSheetFooter>
              <HudSheetClose asChild>
                <HudButton type="submit">Save changes</HudButton>
              </HudSheetClose>
            </HudSheetFooter>
          </HudSheetContent>
        </HudSheet>
      ))}
    </div>
  )
}
