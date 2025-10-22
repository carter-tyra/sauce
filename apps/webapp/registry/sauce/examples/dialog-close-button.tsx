import { HudButton } from "@/registry/sauce/ui/hud-button"
import {
  HudDialog,
  HudDialogClose,
  HudDialogContent,
  HudDialogDescription,
  HudDialogFooter,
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
        <HudButton
          variant="outline"
          className="text-foreground-secondary border-border bg-accent border font-mono text-xs uppercase"
        >
          Share
        </HudButton>
      </HudDialogTrigger>
      <HudDialogContent className="border-border rounded-none border bg-black/95 sm:max-w-md">
        <HudDialogHeader>
          <HudDialogTitle className="text-primary/90 font-mono text-xs uppercase">
            Share link
          </HudDialogTitle>
          <HudDialogDescription className="text-foreground-secondary font-mono text-xs">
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
              defaultValue="https://sauceui.com/docs/installation"
              readOnly
              className="text-foreground-secondary border-border bg-accent border font-mono text-xs"
            />
          </div>
        </div>
        <HudDialogFooter className="sm:justify-start">
          <HudDialogClose asChild>
            <HudButton
              type="button"
              variant="secondary"
              className="text-foreground-secondary border-border bg-accent border font-mono text-xs uppercase"
            >
              Close
            </HudButton>
          </HudDialogClose>
        </HudDialogFooter>
      </HudDialogContent>
    </HudDialog>
  )
}
