import { HudButton } from "@/registry/sauce/ui/hud-button"
import { HudNavbar } from "@/registry/sauce/ui/hud-navbar"

export default function HudNavbarDemo() {
  return (
    <HudNavbar
      logo={
        <span className="font-mono text-lg font-bold tracking-wider uppercase">
          SYSTEM
        </span>
      }
      items={[
        { label: "Dashboard", href: "#", active: true },
        { label: "Analytics", href: "#" },
        { label: "Settings", href: "#" },
      ]}
      actions={
        <>
          <HudButton variant="outline" size="sm">
            Login
          </HudButton>
        </>
      }
      corners
      glow
    />
  )
}
