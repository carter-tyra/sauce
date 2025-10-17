import { HudButton } from "@/registry/sauce/ui/hud-button"
import {
  HudDialog,
  HudDialogContent,
  HudDialogDescription,
  HudDialogFooter,
  HudDialogHeader,
  HudDialogTitle,
  HudDialogTrigger,
} from "@/registry/sauce/ui/hud-dialog"
import { HudInput } from "@/registry/sauce/ui/hud-input"
import { HudLabel } from "@/registry/sauce/ui/hud-label"
import { HudTextarea } from "@/registry/sauce/ui/hud-textarea"

export function PresetSave() {
  return (
    <HudDialog>
      <HudDialogTrigger asChild>
        <HudButton variant="secondary">Save</HudButton>
      </HudDialogTrigger>
      <HudDialogContent>
        <HudDialogHeader>
          <HudDialogTitle>Save preset</HudDialogTitle>
          <HudDialogDescription>
            This will save the current playground state as a preset which you
            can access later or share with others.
          </HudDialogDescription>
        </HudDialogHeader>
        <div className="grid gap-6 py-4">
          <div className="grid gap-3">
            <HudLabel htmlFor="name">Name</HudLabel>
            <HudInput id="name" autoFocus />
          </div>
          <div className="grid gap-3">
            <HudLabel htmlFor="description">Description</HudLabel>
            <HudTextarea id="description" />
          </div>
        </div>
        <HudDialogFooter>
          <HudButton type="submit">Save</HudButton>
        </HudDialogFooter>
      </HudDialogContent>
    </HudDialog>
  )
}
