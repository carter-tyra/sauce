import { HudKbd, HudKbdGroup } from "@/registry/sauce/ui/hud-kbd"

export default function KbdDemo() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-2">
        <span className="font-mono text-sm">Press</span>
        <HudKbd>Ctrl</HudKbd>
        <span className="font-mono text-sm">+</span>
        <HudKbd>K</HudKbd>
        <span className="font-mono text-sm">to open command palette</span>
      </div>
      <div className="flex items-center gap-2">
        <span className="font-mono text-sm">Save with</span>
        <HudKbdGroup>
          <HudKbd>Ctrl</HudKbd>
          <HudKbd>S</HudKbd>
        </HudKbdGroup>
      </div>
      <div className="flex items-center gap-2">
        <span className="font-mono text-sm">Navigate with</span>
        <HudKbd>↑</HudKbd>
        <HudKbd>↓</HudKbd>
        <HudKbd>←</HudKbd>
        <HudKbd>→</HudKbd>
      </div>
    </div>
  )
}
