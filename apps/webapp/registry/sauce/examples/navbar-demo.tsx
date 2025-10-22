import { Bell, Search } from "lucide-react"

import { HudButton } from "@/registry/sauce/ui/hud-button"
import { HudNavbar } from "@/registry/sauce/ui/hud-navbar"

const items = [
  { label: "Home", href: "#", active: true },
  { label: "Products", href: "#" },
  { label: "About", href: "#" },
  { label: "Contact", href: "#" },
]

export default function NavbarDemo() {
  return (
    <HudNavbar
      logo={<span className="font-mono text-lg font-bold">LOGO</span>}
      items={items}
      actions={
        <div className="flex gap-2">
          <HudButton variant="ghost" size="icon">
            <Search className="h-4 w-4" />
          </HudButton>
          <HudButton variant="ghost" size="icon">
            <Bell className="h-4 w-4" />
          </HudButton>
        </div>
      }
      corners
      glow
    />
  )
}
