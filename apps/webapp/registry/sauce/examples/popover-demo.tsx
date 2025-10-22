import { HudButton } from "@/registry/sauce/ui/hud-button"
import { HudInput } from "@/registry/sauce/ui/hud-input"
import { HudLabel } from "@/registry/sauce/ui/hud-label"
import {
  HudPopover,
  HudPopoverContent,
  HudPopoverTrigger,
} from "@/registry/sauce/ui/hud-popover"

export default function PopoverDemo() {
  return (
    <HudPopover>
      <HudPopoverTrigger asChild>
        <HudButton
          variant="outline"
          className="text-foreground-secondary border-border w-full border font-mono text-xs tracking-[-0.03em]"
        >
          Open popover
        </HudButton>
      </HudPopoverTrigger>
      <HudPopoverContent className="w-80">
        <div className="grid gap-4">
          <div className="space-y-2">
            <h4 className="text-primary/90 font-mono text-sm tracking-[-0.03em]">
              Dimensions
            </h4>
            <p className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
              Set the dimensions for the layer.
            </p>
          </div>
          <div className="grid gap-2">
            <div className="grid grid-cols-3 items-center gap-4">
              <HudLabel
                htmlFor="width"
                className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
              >
                Width
              </HudLabel>
              <HudInput
                id="width"
                defaultValue="100%"
                className="text-foreground-secondary placeholder:text-foreground-secondary col-span-2 h-8 font-mono text-xs tracking-[-0.03em] placeholder:text-xs"
              />
            </div>
            <div className="grid grid-cols-3 items-center gap-4">
              <HudLabel
                htmlFor="maxWidth"
                className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
              >
                Max. width
              </HudLabel>
              <HudInput
                id="maxWidth"
                defaultValue="300px"
                className="text-foreground-secondary placeholder:text-foreground-secondary col-span-2 h-8 font-mono text-xs tracking-[-0.03em] placeholder:text-xs"
              />
            </div>
            <div className="grid grid-cols-3 items-center gap-4">
              <HudLabel
                htmlFor="height"
                className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
              >
                Height
              </HudLabel>
              <HudInput
                id="height"
                defaultValue="25px"
                className="text-foreground-secondary placeholder:text-foreground-secondary col-span-2 h-8 font-mono text-xs tracking-[-0.03em] placeholder:text-xs"
              />
            </div>
            <div className="grid grid-cols-3 items-center gap-4">
              <HudLabel
                htmlFor="maxHeight"
                className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
              >
                Max. height
              </HudLabel>
              <HudInput
                id="maxHeight"
                defaultValue="none"
                className="text-foreground-secondary placeholder:text-foreground-secondary col-span-2 h-8 font-mono text-xs tracking-[-0.03em] placeholder:text-xs"
              />
            </div>
          </div>
        </div>
      </HudPopoverContent>
    </HudPopover>
  )
}
