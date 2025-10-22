"use client"

import * as React from "react"
import {
  Battery,
  Bell,
  Bluetooth,
  ChevronLeft,
  ChevronRight,
  Gauge,
  Heart,
  List,
  Lock,
  Map,
  Maximize2,
  MoreHorizontal,
  Pause,
  Search,
  Settings,
  Shield,
  SkipBack,
  SkipForward,
  User,
  Volume2,
  Wifi,
  Wind,
  Zap,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { HudToggleSwitch } from "@/registry/sauce/ui/hud-toggle-switch"

export interface HudVehicleControlProps
  extends React.HTMLAttributes<HTMLDivElement> {
  vehicleModel?: string
}

export function HudVehicleControl({
  className,
  vehicleModel = "CYBERTRUCK",
  ...props
}: HudVehicleControlProps) {
  const [selectedMenu, setSelectedMenu] = React.useState("outlets")
  const [outletsEnabled, setOutletsEnabled] = React.useState(true)
  const [cabinOutlets, setCabinOutlets] = React.useState(true)
  const [bedOutlets, setBedOutlets] = React.useState(false)

  const menuItems = [
    { id: "controls", label: "Controls", icon: Settings },
    { id: "dynamics", label: "Dynamics", icon: Gauge },
    { id: "towing", label: "Towing & Hauling", icon: Wind },
    { id: "charging", label: "Charging", icon: Zap },
    { id: "outlets", label: "Outlets & Mods", icon: Zap },
    { id: "autopilot", label: "Autopilot", icon: Shield },
    { id: "locks", label: "Locks", icon: Lock },
    { id: "lights", label: "Lights", icon: Zap },
    { id: "display", label: "Display", icon: Maximize2 },
    { id: "trips", label: "Trips", icon: Map },
    { id: "navigation", label: "Navigation", icon: Map },
    { id: "safety", label: "Safety", icon: Shield },
    { id: "service", label: "Service", icon: Settings },
    { id: "software", label: "Software", icon: Settings },
    { id: "upgrade", label: "Upgrade", icon: Zap },
  ]

  return (
    <div
      className={cn(
        "text-foreground flex h-screen overflow-hidden bg-black font-mono",
        className
      )}
      {...props}
    >
      {/* Main Content */}
      <div className="flex flex-1 flex-col">
        {/* Top Bar */}
        <div className="border-foreground/10 flex items-center justify-between border-b bg-black/50 px-8 py-4 backdrop-blur">
          <div className="flex items-center gap-4 text-xs">
            <span className="font-bold">P</span>
            <span className="text-foreground/60">RWD</span>
            <div className="flex items-center gap-1">
              <div className="border-foreground/40 h-2 w-12 border">
                <div className="bg-foreground/60 h-full w-[86%]" />
              </div>
              <span>86%</span>
            </div>
            <Lock className="h-3 w-3" />
          </div>

          <div className="absolute left-1/2 flex -translate-x-1/2 items-center gap-6 text-xs">
            <span>12:30 PM</span>
            <span>72°F</span>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative flex-1">
              <Search className="text-foreground/40 absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search Cybertruck Settings"
                className="border-foreground/20 bg-foreground/5 text-foreground placeholder:text-foreground/40 focus:border-foreground/40 w-96 border py-2 pr-4 pl-10 text-xs focus:outline-none"
              />
            </div>
            <button className="hover:bg-foreground/10 p-2 transition-colors">
              <User className="h-4 w-4" />
            </button>
            <button className="hover:bg-foreground/10 p-2 transition-colors">
              <Bluetooth className="h-4 w-4" />
            </button>
            <button className="hover:bg-foreground/10 p-2 transition-colors">
              <Wifi className="h-4 w-4" />
            </button>
            <button className="hover:bg-foreground/10 p-2 transition-colors">
              <Bell className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Main Layout */}
        <div className="flex flex-1 overflow-hidden">
          {/* Vehicle 3D View */}
          <div className="border-foreground/10 from-foreground/5 flex w-[35%] flex-col border-r bg-gradient-to-br to-transparent p-8">
            {/* Vehicle Status Labels */}
            <div className="mb-4 space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-foreground/60">Closed</span>
                <span className="font-bold">Tonneau</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-foreground/60">Closed</span>
                <span className="font-bold">Tailgate</span>
              </div>
            </div>

            {/* 3D Vehicle Model */}
            <div className="relative flex flex-1 items-center justify-center">
              {/* Simplified Cybertruck SVG */}
              <svg viewBox="0 0 400 300" className="h-full w-full">
                <defs>
                  <linearGradient
                    id="bodyGradient"
                    x1="0%"
                    y1="0%"
                    x2="0%"
                    y2="100%"
                  >
                    <stop
                      offset="0%"
                      stopColor="currentColor"
                      stopOpacity="0.3"
                    />
                    <stop
                      offset="100%"
                      stopColor="currentColor"
                      stopOpacity="0.1"
                    />
                  </linearGradient>
                  <filter id="shadow">
                    <feGaussianBlur in="SourceAlpha" stdDeviation="4" />
                    <feOffset dx="0" dy="4" result="offsetblur" />
                    <feMerge>
                      <feMergeNode />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Body */}
                <path
                  d="M 80 200 L 110 140 L 160 120 L 240 120 L 280 140 L 320 200 Z"
                  fill="url(#bodyGradient)"
                  stroke="currentColor"
                  strokeWidth="2"
                  filter="url(#shadow)"
                />

                {/* Windshield */}
                <path
                  d="M 160 120 L 180 100 L 220 100 L 240 120"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  opacity="0.6"
                />

                {/* Wheels */}
                <circle
                  cx="130"
                  cy="200"
                  r="22"
                  fill="currentColor"
                  opacity="0.2"
                />
                <circle
                  cx="130"
                  cy="200"
                  r="22"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                />
                <circle
                  cx="130"
                  cy="200"
                  r="12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                />

                <circle
                  cx="270"
                  cy="200"
                  r="22"
                  fill="currentColor"
                  opacity="0.2"
                />
                <circle
                  cx="270"
                  cy="200"
                  r="22"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                />
                <circle
                  cx="270"
                  cy="200"
                  r="12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                />

                {/* Details */}
                <line
                  x1="185"
                  y1="120"
                  x2="185"
                  y2="140"
                  stroke="currentColor"
                  strokeWidth="1"
                  opacity="0.4"
                />
                <line
                  x1="215"
                  y1="120"
                  x2="215"
                  y2="140"
                  stroke="currentColor"
                  strokeWidth="1"
                  opacity="0.4"
                />

                {/* Headlights */}
                <circle
                  cx="110"
                  cy="145"
                  r="3"
                  fill="currentColor"
                  opacity="0.6"
                />
                <circle
                  cx="290"
                  cy="145"
                  r="3"
                  fill="currentColor"
                  opacity="0.6"
                />
              </svg>

              {/* Label indicators */}
              <div className="absolute top-[25%] left-[20%] text-xs">
                <div className="border-foreground/20 border bg-black/80 px-2 py-1">
                  <div className="text-foreground/60">Closed</div>
                  <div className="font-bold">Trunk</div>
                </div>
              </div>

              <div className="absolute right-[15%] bottom-[30%] text-xs">
                <div className="border-foreground/20 border bg-black/80 px-2 py-1">
                  <div className="text-foreground/60">Terrain</div>
                  <div className="font-bold">Ride Height</div>
                </div>
              </div>
            </div>

            {/* Media Player */}
            <div className="border-foreground/10 mt-6 border-t pt-4">
              <div className="mb-4 flex gap-3">
                <div className="border-foreground/20 h-16 w-16 border bg-gradient-to-br from-red-500/20 to-orange-500/20">
                  <div className="text-foreground/40 flex h-full items-center justify-center text-xs">
                    🎸
                  </div>
                </div>
                <div className="flex-1">
                  <div className="mb-1 flex items-center justify-between">
                    <span className="text-xs font-bold">Under the Bridge</span>
                    <button className="text-foreground/60 hover:text-foreground transition-colors">
                      <Heart className="h-3 w-3" />
                    </button>
                  </div>
                  <div className="text-foreground/60 text-xs">Chill</div>
                </div>
              </div>

              {/* Playback controls */}
              <div className="mb-3 flex items-center justify-center gap-4">
                <button className="hover:text-foreground/80 transition-colors">
                  <SkipBack className="h-4 w-4" />
                </button>
                <button className="border-foreground/20 hover:bg-foreground/10 border p-2 transition-colors">
                  <Pause className="h-4 w-4" />
                </button>
                <button className="hover:text-foreground/80 transition-colors">
                  <SkipForward className="h-4 w-4" />
                </button>
              </div>

              {/* Progress bar */}
              <div className="bg-foreground/20 relative h-1">
                <div className="bg-foreground/60 absolute h-full w-[35%]" />
              </div>

              {/* Bottom controls */}
              <div className="mt-3 flex items-center justify-center gap-2">
                <button className="hover:text-foreground/80 transition-colors">
                  <Volume2 className="h-3 w-3" />
                </button>
                <button className="hover:text-foreground/80 transition-colors">
                  <Maximize2 className="h-3 w-3" />
                </button>
                <button className="hover:text-foreground/80 transition-colors">
                  <List className="h-3 w-3" />
                </button>
              </div>
            </div>
          </div>

          {/* Center Menu */}
          <div className="border-foreground/10 bg-background/20 w-64 border-r">
            <div className="flex h-full flex-col overflow-y-auto">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setSelectedMenu(item.id)}
                  className={cn(
                    "border-foreground/10 hover:bg-foreground/5 flex items-center gap-3 border-b px-6 py-4 text-left text-xs transition-colors",
                    selectedMenu === item.id && "bg-foreground/10 font-bold"
                  )}
                >
                  <item.icon className="h-4 w-4" />
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Right Panel - Settings Content */}
          <div className="flex flex-1 flex-col overflow-y-auto">
            <div className="border-foreground/10 bg-background/10 border-b p-8">
              <h2 className="mb-6 text-lg font-bold tracking-wider uppercase">
                {selectedMenu === "outlets" && "Outlets & Mods"}
              </h2>

              {selectedMenu === "outlets" && (
                <div className="space-y-8">
                  {/* Outlets Toggle */}
                  <div className="border-foreground/20 border-l-2 pl-6">
                    <HudToggleSwitch
                      label="Outlets"
                      description="6.5 kW"
                      checked={outletsEnabled}
                      onChange={(e) => setOutletsEnabled(e.target.checked)}
                      variant="accent"
                    />
                  </div>

                  {/* Cabin Outlets */}
                  <div className="border-foreground/20 space-y-4 border-l-2 pl-6">
                    <HudToggleSwitch
                      label="Enable Cabin Outlets on Entry"
                      description="May consume power even if not in use."
                      checked={cabinOutlets}
                      onChange={(e) => setCabinOutlets(e.target.checked)}
                      variant="accent"
                    />
                    <HudToggleSwitch
                      label="Keep On Cabin and Bed Outlets"
                      description="Outlets will remain on for 12 hours."
                      checked={bedOutlets}
                      onChange={(e) => setBedOutlets(e.target.checked)}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Vehicle Top View */}
            <div className="border-foreground/10 to-foreground/5 flex flex-1 items-center justify-center border-b bg-gradient-to-br from-transparent p-8">
              <div className="relative">
                {/* Top-down vehicle view */}
                <svg viewBox="0 0 200 400" className="h-96 w-48">
                  <defs>
                    <linearGradient
                      id="topGradient"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="0%"
                    >
                      <stop
                        offset="0%"
                        stopColor="currentColor"
                        stopOpacity="0.1"
                      />
                      <stop
                        offset="50%"
                        stopColor="currentColor"
                        stopOpacity="0.2"
                      />
                      <stop
                        offset="100%"
                        stopColor="currentColor"
                        stopOpacity="0.1"
                      />
                    </linearGradient>
                  </defs>

                  {/* Vehicle body */}
                  <rect
                    x="40"
                    y="80"
                    width="120"
                    height="240"
                    fill="url(#topGradient)"
                    stroke="currentColor"
                    strokeWidth="2"
                  />

                  {/* Windshield */}
                  <rect
                    x="50"
                    y="90"
                    width="100"
                    height="40"
                    fill="currentColor"
                    opacity="0.1"
                  />

                  {/* Cab divider */}
                  <line
                    x1="40"
                    y1="180"
                    x2="160"
                    y2="180"
                    stroke="currentColor"
                    strokeWidth="1"
                    opacity="0.4"
                  />

                  {/* Bed */}
                  <rect
                    x="50"
                    y="190"
                    width="100"
                    height="120"
                    fill="currentColor"
                    opacity="0.05"
                  />

                  {/* Doors */}
                  <line
                    x1="60"
                    y1="140"
                    x2="60"
                    y2="170"
                    stroke="currentColor"
                    strokeWidth="1"
                    opacity="0.4"
                  />
                  <line
                    x1="140"
                    y1="140"
                    x2="140"
                    y2="170"
                    stroke="currentColor"
                    strokeWidth="1"
                    opacity="0.4"
                  />
                </svg>

                {/* Power Feed Indicators */}
                <div className="absolute top-[20%] right-0 flex items-center gap-2 text-xs">
                  <div className="bg-foreground/60 h-2 w-8" />
                  <div>
                    <div className="font-bold">Power Feed</div>
                    <div className="text-foreground/60">Trunk</div>
                  </div>
                </div>

                <div className="absolute top-[40%] right-0 flex items-center gap-2 text-xs">
                  <div className="bg-foreground/60 h-2 w-8" />
                  <div>
                    <div className="font-bold">Power Feed</div>
                    <div className="text-foreground/60">Rear</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Control Bar */}
            <div className="border-foreground/10 flex items-center justify-between border-t bg-black/50 px-8 py-4 backdrop-blur">
              <button className="hover:bg-foreground/10 p-2 transition-colors">
                <ChevronLeft className="h-5 w-5" />
              </button>

              <div className="flex items-center gap-4">
                <button className="hover:bg-foreground/10 p-2 transition-colors">
                  <Wind className="h-5 w-5" />
                </button>
                <button className="border border-orange-500/50 bg-orange-500/20 p-2">
                  <Zap className="h-5 w-5 text-orange-500" />
                </button>
                <button className="hover:bg-foreground/10 p-2 transition-colors">
                  <Shield className="h-5 w-5" />
                </button>
                <button className="hover:bg-foreground/10 p-2 transition-colors">
                  <Zap className="h-5 w-5" />
                </button>
                <button className="border border-green-500/50 bg-green-500/20 p-2">
                  <div className="h-5 w-5 text-xs font-bold text-green-500">
                    📊
                  </div>
                </button>
                <button className="hover:bg-foreground/10 p-2 transition-colors">
                  <Settings className="h-5 w-5" />
                </button>
                <button className="hover:bg-foreground/10 p-2 transition-colors">
                  <MoreHorizontal className="h-5 w-5" />
                </button>
              </div>

              <div className="flex items-center gap-4">
                <button className="border-foreground/20 hover:bg-foreground/10 flex items-center gap-2 border px-4 py-2 transition-colors">
                  <Wind className="h-4 w-4" />
                  <span className="text-xl font-bold">72</span>
                </button>
                <button className="hover:bg-foreground/10 p-2 transition-colors">
                  <Volume2 className="h-5 w-5" />
                </button>
                <button className="hover:bg-foreground/10 p-2 transition-colors">
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
