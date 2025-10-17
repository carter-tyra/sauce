import { HudLabel } from "@/registry/sauce/ui/hud-label"
import { HudTextarea } from "@/registry/sauce/ui/hud-textarea"

export function TextareaDemo() {
  return (
    <div className="flex w-full flex-col gap-10">
      <HudTextarea placeholder="Type your message here." />
      <HudTextarea placeholder="Type your message here." aria-invalid="true" />
      <div className="grid gap-3">
        <HudLabel htmlFor="textarea-demo-message">HudLabel</HudLabel>
        <HudTextarea
          id="textarea-demo-message"
          placeholder="Type your message here."
          rows={6}
        />
      </div>
      <div className="grid gap-3">
        <HudLabel htmlFor="textarea-demo-message-2">
          With label and description
        </HudLabel>
        <HudTextarea
          id="textarea-demo-message-2"
          placeholder="Type your message here."
          rows={6}
        />
        <div className="text-muted-foreground text-sm">
          Type your message and press enter to send.
        </div>
      </div>
      <div className="grid gap-3">
        <HudLabel htmlFor="textarea-demo-disabled">Disabled</HudLabel>
        <HudTextarea
          id="textarea-demo-disabled"
          placeholder="Type your message here."
          disabled
        />
      </div>
    </div>
  )
}
