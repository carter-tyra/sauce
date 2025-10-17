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

export default function SheetDemo() {
  return (
    <HudSheet>
      <HudSheetTrigger asChild>
        <HudButton variant="outline">Open</HudButton>
      </HudSheetTrigger>
      <HudSheetContent>
        <HudSheetHeader>
          <HudSheetTitle>Edit profile</HudSheetTitle>
          <HudSheetDescription>
            Make changes to your profile here. Click save when you&apos;re done.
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
  )
}
