import { HudButton } from "@/registry/sauce/ui/hud-button"
import { HudInput } from "@/registry/sauce/ui/hud-input"

export default function InputWithButton() {
  return (
    <div className="flex w-full max-w-sm items-center gap-2">
      <HudInput
        type="email"
        placeholder="Email"
        className="text-foreground-secondary placeholder:text-foreground-secondary font-mono text-xs tracking-[-0.03em] placeholder:text-xs"
      />
      <HudButton
        type="submit"
        variant="hologram"
        className="text-foreground-secondary border-border w-full border font-mono text-xs tracking-[-0.03em]"
      >
        Subscribe
      </HudButton>
    </div>
  )
}
