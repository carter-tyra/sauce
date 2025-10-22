import { HudLabel } from "@/registry/sauce/ui/hud-label"
import { HudTextarea } from "@/registry/sauce/ui/hud-textarea"

export default function TextareaWithText() {
  return (
    <div className="grid w-full gap-3">
      <HudLabel
        htmlFor="message-2"
        className="text-primary/90 font-mono text-xs uppercase"
      >
        Your Message
      </HudLabel>
      <HudTextarea
        placeholder="Type your message here."
        id="message-2"
        className="text-foreground-secondary placeholder:text-foreground-secondary border-border border font-mono text-xs placeholder:text-xs"
      />
      <p className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
        Your message will be copied to the support team.
      </p>
    </div>
  )
}
