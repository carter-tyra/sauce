import { HudLabel } from "@/registry/sauce/ui/hud-label"
import { HudTextarea } from "@/registry/sauce/ui/hud-textarea"

export default function TextareaWithLabel() {
  return (
    <div className="grid w-full gap-3">
      <HudLabel htmlFor="message">Your message</HudLabel>
      <HudTextarea placeholder="Type your message here." id="message" />
    </div>
  )
}
