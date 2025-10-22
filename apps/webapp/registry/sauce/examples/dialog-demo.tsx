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

export default function DialogDemo() {
  return (
    <HudDialog>
      <form>
        <HudDialogTrigger asChild>
          <HudButton
            variant="outline"
            className="text-foreground-secondary border-border bg-accent border font-mono text-xs uppercase"
          >
            Open Dialog
          </HudButton>
        </HudDialogTrigger>
        <HudDialogContent className="border-border rounded-none border bg-black/95 sm:max-w-[425px]">
          <HudDialogHeader>
            <HudDialogTitle className="text-primary/90 font-mono text-xs uppercase">
              Edit profile
            </HudDialogTitle>
            <HudDialogDescription className="text-foreground-secondary font-mono text-xs">
              Make changes to your profile here. Click save when you&apos;re
              done.
            </HudDialogDescription>
          </HudDialogHeader>
          <div className="grid gap-4">
            <div className="grid gap-3">
              <HudLabel
                htmlFor="name-1"
                className="text-primary/90 font-mono text-xs uppercase"
              >
                Name
              </HudLabel>
              <HudInput
                id="name-1"
                name="name"
                defaultValue="Pedro Duarte"
                className="text-foreground-secondary border-border bg-accent border font-mono text-xs"
              />
            </div>
            <div className="grid gap-3">
              <HudLabel
                htmlFor="username-1"
                className="text-primary/90 font-mono text-xs uppercase"
              >
                Username
              </HudLabel>
              <HudInput
                id="username-1"
                name="username"
                defaultValue="@peduarte"
                className="text-foreground-secondary border-border bg-accent border font-mono text-xs"
              />
            </div>
          </div>
          <HudDialogFooter>
            <HudDialogClose asChild>
              <HudButton
                variant="outline"
                className="text-foreground-secondary border-border bg-accent border font-mono text-xs uppercase"
              >
                Cancel
              </HudButton>
            </HudDialogClose>
            <HudButton
              type="submit"
              className="text-foreground-secondary border-border bg-accent border font-mono text-xs uppercase"
            >
              Save changes
            </HudButton>
          </HudDialogFooter>
        </HudDialogContent>
      </form>
    </HudDialog>
  )
}
