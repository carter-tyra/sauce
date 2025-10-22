import { HudInput } from "@/registry/sauce/ui/hud-input"
import { HudLabel } from "@/registry/sauce/ui/hud-label"

export default function InputFile() {
  return (
    <div className="grid w-full max-w-sm items-center gap-3">
      <HudLabel
        htmlFor="picture"
        className="text-primary/90 font-mono text-xs uppercase"
      >
        Picture
      </HudLabel>
      <HudInput
        id="picture"
        type="file"
        className="text-foreground-secondary border-border bg-accent border font-mono text-xs"
      />
    </div>
  )
}
