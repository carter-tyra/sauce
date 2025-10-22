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
        <HudButton
          variant="hologram"
          className="text-foreground-secondary border-border w-full border font-mono text-xs tracking-[-0.03em]"
        >
          Open
        </HudButton>
      </HudSheetTrigger>
      <HudSheetContent>
        <HudSheetHeader>
          <HudSheetTitle className="text-primary/90 font-mono text-sm tracking-[-0.03em]">
            Edit profile
          </HudSheetTitle>
          <HudSheetDescription className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
            Make changes to your profile here. Click save when you&apos;re done.
          </HudSheetDescription>
        </HudSheetHeader>
        <div className="grid flex-1 auto-rows-min gap-6 px-4">
          <div className="grid gap-3">
            <HudLabel
              htmlFor="sheet-demo-name"
              className="text-primary/70 text-xs tracking-[-0.03em]"
            >
              Name
            </HudLabel>
            <HudInput
              id="sheet-demo-name"
              defaultValue="Pedro Duarte"
              className="text-foreground-secondary placeholder:text-foreground-secondary font-mono text-xs tracking-[-0.03em] placeholder:text-xs"
            />
          </div>
          <div className="grid gap-3">
            <HudLabel
              htmlFor="sheet-demo-username"
              className="text-primary/70 text-xs tracking-[-0.03em]"
            >
              Username
            </HudLabel>
            <HudInput
              id="sheet-demo-username"
              defaultValue="@peduarte"
              className="text-foreground-secondary placeholder:text-foreground-secondary font-mono text-xs tracking-[-0.03em] placeholder:text-xs"
            />
          </div>
        </div>
        <HudSheetFooter>
          <HudButton
            type="submit"
            variant="hologram"
            className="text-foreground-secondary border-border w-full border font-mono text-xs tracking-[-0.03em]"
          >
            Save changes
          </HudButton>
          <HudSheetClose asChild>
            <HudButton
              variant="hologram"
              className="text-foreground-secondary border-border w-full border font-mono text-xs tracking-[-0.03em]"
            >
              Close
            </HudButton>
          </HudSheetClose>
        </HudSheetFooter>
      </HudSheetContent>
    </HudSheet>
  )
}
