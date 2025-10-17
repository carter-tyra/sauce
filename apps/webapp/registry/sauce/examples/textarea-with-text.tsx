import { HudLabel } from "@/registry/sauce/ui/hud-label"
import { HudTextarea } from "@/registry/sauce/ui/hud-textarea"

export default function TextareaWithText() {
  return (
    <div className="grid w-full gap-3">
      <HudLabel htmlFor="message-2">Your Message</HudLabel>
      <HudTextarea placeholder="Type your message here." id="message-2" />
      <p className="text-muted-foreground text-sm">
        Your message will be copied to the support team.
      </p>
    </div>
  )
}
