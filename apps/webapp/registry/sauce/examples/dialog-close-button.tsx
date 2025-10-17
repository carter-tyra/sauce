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

export default function DialogCloseButton() {
  return (
    <HudDialog>
      <HudDialogTrigger asChild>
        <HudButton variant="outline">Share</HudButton>
      </HudDialogTrigger>
      <HudDialogContent className="sm:max-w-md">
        <HudDialogHeader>
          <HudDialogTitle>Share link</HudDialogTitle>
          <HudDialogDescription>
            Anyone who has this link will be able to view this.
          </HudDialogDescription>
        </HudDialogHeader>
        <div className="flex items-center gap-2">
          <div className="grid flex-1 gap-2">
            <HudLabel htmlFor="link" className="sr-only">
              Link
            </HudLabel>
            <HudInput
              id="link"
              defaultValue="https://ui.shadcn.com/docs/installation"
              readOnly
            />
          </div>
        </div>
        <DialogFooter className="sm:justify-start">
          <DialogClose asChild>
            <HudButton type="button" variant="secondary">
              Close
            </HudButton>
          </DialogClose>
        </DialogFooter>
      </HudDialogContent>
    </HudDialog>
  )
}
