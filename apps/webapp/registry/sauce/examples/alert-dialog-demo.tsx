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
        <HudButton variant="outline">Show HudDialog</HudButton>
      </HudAlertDialogTrigger>
      <HudAlertDialogContent>
        <HudAlertDialogHeader>
          <HudAlertDialogTitle>Are you absolutely sure?</HudAlertDialogTitle>
          <HudAlertDialogDescription>
            This action cannot be undone. This will permanently delete your
            account and remove your data from our servers.
          </HudAlertDialogDescription>
        </HudAlertDialogHeader>
        <HudAlertDialogFooter>
          <HudAlertDialogCancel>Cancel</HudAlertDialogCancel>
          <HudAlertDialogAction>Continue</HudAlertDialogAction>
        </HudAlertDialogFooter>
      </HudAlertDialogContent>
    </HudAlertDialog>
  )
}
