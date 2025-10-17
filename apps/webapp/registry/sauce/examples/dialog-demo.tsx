import { HudButton } from "@/registry/sauce/ui/hud-button"
import {
  HudDialog,
  DialogClose,
  HudDialogContent,
  HudDialogDescription,
  DialogFooter,
  HudDialogHeader,
  HudDialogTitle,
  HudDialogTrigger,
} from "@/registry/sauce/ui/hud-dialog"
import { HudInput } from "@/registry/sauce/ui/hud-input"
import { HudLabel } from "@/registry/sauce/ui/hud-label"

export default function DialogDemo() {
  return (
    <HudDialog>
      <form>
        <HudDialogTrigger asChild>
          <HudButton variant="outline">Open HudDialog</HudButton>
        </HudDialogTrigger>
        <HudDialogContent className="sm:max-w-[425px]">
          <HudDialogHeader>
            <HudDialogTitle>Edit profile</HudDialogTitle>
            <HudDialogDescription>
              Make changes to your profile here. Click save when you&apos;re
              done.
            </HudDialogDescription>
          </HudDialogHeader>
          <div className="grid gap-4">
            <div className="grid gap-3">
              <HudLabel htmlFor="name-1">Name</HudLabel>
              <HudInput id="name-1" name="name" defaultValue="Pedro Duarte" />
            </div>
            <div className="grid gap-3">
              <HudLabel htmlFor="username-1">Username</HudLabel>
              <HudInput id="username-1" name="username" defaultValue="@peduarte" />
            </div>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <HudButton variant="outline">Cancel</HudButton>
            </DialogClose>
            <HudButton type="submit">Save changes</HudButton>
          </DialogFooter>
        </HudDialogContent>
      </form>
    </HudDialog>
  )
}
