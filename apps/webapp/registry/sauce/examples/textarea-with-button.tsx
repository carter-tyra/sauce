import { HudButton } from "@/registry/sauce/ui/hud-button"
import { HudTextarea } from "@/registry/sauce/ui/hud-textarea"

export default function TextareaWithButton() {
  return (
    <div className="grid w-full gap-2">
      <HudTextarea
        placeholder="Type your message here."
        className="text-foreground-secondary border-border placeholder:text-foreground-secondary border font-mono text-xs placeholder:text-xs"
      />
      <HudButton
        variant="secondary"
        className="text-foreground-secondary border-border border font-mono text-xs uppercase"
      >
        Send message
      </HudButton>
    </div>
  )
}
