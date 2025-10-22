import { HudLabel } from "@/registry/sauce/ui/hud-label"
import { HudTextarea } from "@/registry/sauce/ui/hud-textarea"

export default function TextareaWithLabel() {
  return (
    <div className="grid w-full gap-3">
      <HudLabel
        htmlFor="message"
        className="text-primary/90 font-mono text-xs uppercase"
      >
        Your message
      </HudLabel>
      <HudTextarea
        placeholder="Type your message here."
        id="message"
        className="text-foreground-secondary border-border placeholder:text-foreground-secondary border font-mono text-xs placeholder:text-xs"
      />
    </div>
  )
}
