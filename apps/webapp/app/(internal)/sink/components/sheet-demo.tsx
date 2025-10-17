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

export function SheetDemo() {
  return (
    <div className="flex flex-col gap-6 md:flex-row">
      <HudSheet>
        <HudSheetTrigger asChild>
          <HudButton variant="outline">Open</HudButton>
        </HudSheetTrigger>
        <HudSheetContent>
          <HudSheetHeader>
            <HudSheetTitle>Edit profile</HudSheetTitle>
            <HudSheetDescription>
              Make changes to your profile here. Click save when you&apos;re
              done.
            </HudSheetDescription>
          </HudSheetHeader>
          <div className="grid flex-1 auto-rows-min gap-6 px-4">
            <div className="grid gap-3">
              <HudLabel htmlFor="sheet-demo-name">Name</HudLabel>
              <HudInput id="sheet-demo-name" defaultValue="Pedro Duarte" />
            </div>
            <div className="grid gap-3">
              <HudLabel htmlFor="sheet-demo-username">Username</HudLabel>
              <HudInput id="sheet-demo-username" defaultValue="@peduarte" />
            </div>
          </div>
          <HudSheetFooter>
            <HudButton type="submit">Save changes</HudButton>
            <HudSheetClose asChild>
              <HudButton variant="outline">Close</HudButton>
            </HudSheetClose>
          </HudSheetFooter>
        </HudSheetContent>
      </HudSheet>
      <div className="flex gap-2">
        {SHEET_SIDES.map((side) => (
          <HudSheet key={side}>
            <HudSheetTrigger asChild>
              <HudButton variant="outline" className="capitalize">
                {side}
              </HudButton>
            </HudSheetTrigger>
            <HudSheetContent side={side}>
              <HudSheetHeader>
                <HudSheetTitle>Edit profile</HudSheetTitle>
                <HudSheetDescription>
                  Make changes to your profile here. Click save when you&apos;re
                  done.
                </HudSheetDescription>
              </HudSheetHeader>
              <div className="overflow-y-auto px-4 text-sm">
                <h4 className="mb-4 text-lg leading-none font-medium">
                  Lorem Ipsum
                </h4>
                {Array.from({ length: 10 }).map((_, index) => (
                  <p key={index} className="mb-4 leading-normal">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed
                    do eiusmod tempor incididunt ut labore et dolore magna
                    aliqua. Ut enim ad minim veniam, quis nostrud exercitation
                    ullamco laboris nisi ut aliquip ex ea commodo consequat.
                    Duis aute irure dolor in reprehenderit in voluptate velit
                    esse cillum dolore eu fugiat nulla pariatur. Excepteur sint
                    occaecat cupidatat non proident, sunt in culpa qui officia
                    deserunt mollit anim id est laborum.
                  </p>
                ))}
              </div>
              <HudSheetFooter>
                <HudButton type="submit">Save changes</HudButton>
                <HudSheetClose asChild>
                  <HudButton variant="outline">Cancel</HudButton>
                </HudSheetClose>
              </HudSheetFooter>
            </HudSheetContent>
          </HudSheet>
        ))}
      </div>
    </div>
  )
}
