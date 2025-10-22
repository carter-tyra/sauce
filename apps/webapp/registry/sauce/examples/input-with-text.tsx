import { HudInput } from "@/registry/sauce/ui/hud-input"
import { HudLabel } from "@/registry/sauce/ui/hud-label"

export default function InputWithText() {
  return (
    <div className="grid w-full max-w-sm items-center gap-3">
      <HudLabel
        htmlFor="email-2"
        className="text-primary/70 font-mono text-xs tracking-[-0.03em]"
      >
        Email
      </HudLabel>
      <HudInput
        type="email"
        id="email-2"
        placeholder="Email"
        className="text-foreground-secondary placeholder:text-foreground-secondary font-mono text-xs tracking-[-0.03em] placeholder:text-xs"
      />
      <p className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
        Enter your email address.
      </p>
    </div>
  )
}
