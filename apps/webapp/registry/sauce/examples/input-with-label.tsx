import { HudInput } from "@/registry/sauce/ui/hud-input"
import { HudLabel } from "@/registry/sauce/ui/hud-label"

export default function InputWithLabel() {
  return (
    <div className="grid w-full max-w-sm items-center gap-3">
      <HudLabel
        htmlFor="email"
        className="text-primary/70 font-mono text-xs tracking-[-0.03em]"
      >
        Email
      </HudLabel>
      <HudInput
        type="email"
        id="email"
        placeholder="Email"
        className="text-foreground-secondary placeholder:text-foreground-secondary font-mono text-xs tracking-[-0.03em] placeholder:text-xs"
      />
    </div>
  )
}
