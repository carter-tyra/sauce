import { HudInput } from "@/registry/sauce/ui/hud-input"

export default function InputDemo() {
  return (
    <HudInput
      type="email"
      placeholder="Email"
      className="text-foreground-secondary border-border bg-accent border font-mono text-xs"
    />
  )
}
