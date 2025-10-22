import { HudTextarea } from "@/registry/sauce/ui/hud-textarea"

export default function TextareaDemo() {
  return (
    <HudTextarea
      placeholder="Type your message here."
      className="text-foreground-secondary placeholder:text-foreground-secondary border-border border font-mono text-xs placeholder:text-xs"
    />
  )
}
