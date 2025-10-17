import { HudButton } from "@/registry/sauce/ui/hud-button"
import { HudInput } from "@/registry/sauce/ui/hud-input"
import { HudLabel } from "@/registry/sauce/ui/hud-label"
import {
  HudPopover,
  HudPopoverContent,
  HudPopoverTrigger,
} from "@/registry/sauce/ui/hud-popover"

export function PopoverDemo() {
  return (
    <HudPopover>
      <HudPopoverTrigger asChild>
        <HudButton variant="outline">Open popover</HudButton>
      </HudPopoverTrigger>
      <HudPopoverContent className="w-80" align="start">
        <div className="grid gap-4">
          <div className="grid gap-1.5">
            <h4 className="leading-none font-medium">Dimensions</h4>
            <p className="text-muted-foreground text-sm">
              Set the dimensions for the layer.
            </p>
          </div>
          <div className="grid gap-2">
            <div className="grid grid-cols-3 items-center gap-4">
              <HudLabel htmlFor="width">Width</HudLabel>
              <HudInput
                id="width"
                defaultValue="100%"
                className="col-span-2 h-8"
              />
            </div>
            <div className="grid grid-cols-3 items-center gap-4">
              <HudLabel htmlFor="maxWidth">Max. width</HudLabel>
              <HudInput
                id="maxWidth"
                defaultValue="300px"
                className="col-span-2 h-8"
              />
            </div>
            <div className="grid grid-cols-3 items-center gap-4">
              <HudLabel htmlFor="height">Height</HudLabel>
              <HudInput
                id="height"
                defaultValue="25px"
                className="col-span-2 h-8"
              />
            </div>
            <div className="grid grid-cols-3 items-center gap-4">
              <HudLabel htmlFor="maxHeight">Max. height</HudLabel>
              <HudInput
                id="maxHeight"
                defaultValue="none"
                className="col-span-2 h-8"
              />
            </div>
          </div>
        </div>
      </HudPopoverContent>
    </HudPopover>
  )
}
