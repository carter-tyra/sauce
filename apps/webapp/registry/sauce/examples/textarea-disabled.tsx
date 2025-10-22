import { HudTextarea } from "@/registry/sauce/ui/hud-textarea"

export default function TextareaDisabled() {
  return (
    <HudTextarea
      placeholder="Type your message here."
      disabled
      className="border-border border font-mono text-xs placeholder:text-xs"
    />
  )
}
