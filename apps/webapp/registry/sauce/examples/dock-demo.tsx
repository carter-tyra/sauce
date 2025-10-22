"use client"

import { Bell, Home, Search, Settings, User } from "lucide-react"

import { HudDock } from "@/registry/sauce/ui/hud-dock"

const items = [
  {
    label: "Home",
    icon: <Home className="h-5 w-5" />,
    onClick: () => console.log("Home"),
  },
  {
    label: "Search",
    icon: <Search className="h-5 w-5" />,
    onClick: () => console.log("Search"),
  },
  { label: "Notifications", icon: <Bell className="h-5 w-5" />, active: true },
  { label: "Settings", icon: <Settings className="h-5 w-5" /> },
  { label: "Profile", icon: <User className="h-5 w-5" /> },
]

export default function DockDemo() {
  return (
    <div className="relative flex flex-col gap-4">
      <HudDock items={items} position="bottom" corners glow />
      <HudDock items={items.slice(0, 3)} position="left" />
      <HudDock items={items.slice(0, 3)} position="right" />
    </div>
  )
}
