import { HudButton } from "@/registry/sauce/ui/hud-button"
import { HudTextarea } from "@/registry/sauce/ui/hud-textarea"

export default function TextareaWithButton() {
  return (
    <div className="grid w-full gap-2">
      <HudTextarea placeholder="Type your message here." />
      <HudButton>Send message</HudButton>
    </div>
  )
}
