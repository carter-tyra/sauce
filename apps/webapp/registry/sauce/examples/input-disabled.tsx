import { HudInput } from "@/registry/sauce/ui/hud-input"

export default function InputDisabled() {
  return (
    <HudInput
      disabled
      type="email"
      placeholder="Email"
      className="font-mono text-xs"
    />
  )
}
