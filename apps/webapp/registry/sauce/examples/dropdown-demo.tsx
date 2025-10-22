import { ChevronDown, LogOut, Settings, User } from "lucide-react"

import { HudButton } from "@/registry/sauce/ui/hud-button"
import { HudDropdown } from "@/registry/sauce/ui/hud-dropdown"

const items = [
  {
    label: "Profile",
    icon: <User className="h-4 w-4" />,
    onClick: () => console.log("Profile"),
  },
  {
    label: "Settings",
    icon: <Settings className="h-4 w-4" />,
    onClick: () => console.log("Settings"),
  },
  {
    label: "Logout",
    icon: <LogOut className="h-4 w-4" />,
    onClick: () => console.log("Logout"),
  },
]

export default function DropdownDemo() {
  return (
    <HudDropdown
      trigger={
        <HudButton variant="outline">
          Menu <ChevronDown className="ml-2 h-4 w-4" />
        </HudButton>
      }
      items={items}
      corners
    />
  )
}
