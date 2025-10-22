import {
  HudAlertDialog,
  HudAlertDialogAction,
  HudAlertDialogCancel,
  HudAlertDialogContent,
  HudAlertDialogDescription,
  HudAlertDialogFooter,
  HudAlertDialogHeader,
  HudAlertDialogTitle,
  HudAlertDialogTrigger,
} from "@/registry/sauce/ui/hud-alert-dialog"
import { HudButton } from "@/registry/sauce/ui/hud-button"

export default function AlertDialogDemo() {
  return (
    <HudAlertDialog>
      <HudAlertDialogTrigger asChild>
        <HudButton
          variant="bracketed"
          className="text-foreground-secondary border-border hover:text-primary/90 border bg-black/95 font-mono text-xs tracking-[-0.03em] hover:scale-105 hover:bg-black/90"
        >
          Show HudDialog
        </HudButton>
      </HudAlertDialogTrigger>
      <HudAlertDialogContent>
        <HudAlertDialogHeader>
          <HudAlertDialogTitle className="text-primary/90 font-mono text-sm tracking-[-0.03em] uppercase">
            Are you absolutely sure?
          </HudAlertDialogTitle>
          <HudAlertDialogDescription className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
            This action <span className="text-destructive/70">cannot</span> be
            undone. This will permanently delete your account and remove your
            data from our servers.
          </HudAlertDialogDescription>
        </HudAlertDialogHeader>
        <HudAlertDialogFooter>
          <HudAlertDialogCancel className="text-foreground-secondary bg-accent border-border hover:text-primary/90 border font-mono text-xs tracking-[-0.03em] hover:scale-105">
            Cancel
          </HudAlertDialogCancel>
          <HudAlertDialogAction className="text-foreground-secondary border-border hover:text-primary/90 border bg-black/95 font-mono text-xs tracking-[-0.03em] hover:scale-105 hover:bg-black/90">
            Continue
          </HudAlertDialogAction>
        </HudAlertDialogFooter>
      </HudAlertDialogContent>
    </HudAlertDialog>
  )
}
