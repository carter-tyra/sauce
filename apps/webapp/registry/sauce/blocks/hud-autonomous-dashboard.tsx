"use client"

import * as React from "react"
import {
  Calendar,
  Cloud,
  CloudRain,
  Gauge,
  Home,
  Map,
  Music,
  Pause,
  Phone,
  Radio,
  Settings,
  SkipBack,
  SkipForward,
  Sun,
  User,
  Volume2,
  Wifi,
} from "lucide-react"

import { cn } from "@/lib/utils"

export interface HudAutonomousDashboardProps
  extends React.HTMLAttributes<HTMLDivElement> {}

export function HudAutonomousDashboard({
  className,
  ...props
}: HudAutonomousDashboardProps) {
  const [currentSpeed] = React.useState(65)
  const maxSpeed = 600

  const navIcons = [
    { icon: Home, label: "Home" },
    { icon: Calendar, label: "Calendar" },
    { icon: Cloud, label: "Weather" },
    { icon: Gauge, label: "Performance" },
    { icon: Map, label: "Navigation" },
    { icon: User, label: "Profile" },
    { icon: Settings, label: "Settings" },
    { icon: Music, label: "Music" },
  ]

  const weatherDays = [
    { day: "WED", temp: "93°", icon: CloudRain },
    { day: "THU", temp: "73°", icon: CloudRain },
    { day: "FRI", temp: "70°", icon: Sun },
    { day: "SAT", temp: "75°", icon: Sun },
    { day: "SUN", temp: "80°", icon: Sun },
    { day: "MON", temp: "75°", icon: Sun },
  ]

  const newsItems = [
    { image: "🏔️", title: "Mountain Range Discovery" },
    { image: "🚁", title: "Aviation Technology Advance" },
  ]

  return (
    <div
      className={cn(
        "text-foreground flex h-screen overflow-hidden bg-black bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.05)_0%,transparent_50%)] font-mono",
        className
      )}
      {...props}
    >
      {/* Scanline overlay */}
      <div className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(0deg,rgba(0,0,0,0.15),rgba(0,0,0,0.15)_1px,transparent_1px,transparent_2px)] opacity-30" />

      {/* Left Sidebar */}
      <div className="border-foreground/10 relative z-10 flex w-20 flex-col items-center gap-6 border-r bg-black/50 py-8 backdrop-blur">
        {navIcons.map((item, i) => (
          <button
            key={i}
            className="group border-foreground/20 hover:border-foreground/40 hover:bg-foreground/5 relative flex h-12 w-12 items-center justify-center border transition-colors"
            title={item.label}
          >
            <item.icon className="text-foreground/60 group-hover:text-foreground h-5 w-5 transition-colors" />
          </button>
        ))}
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-1 flex-col">
        {/* Top Bar */}
        <div className="border-foreground/10 flex items-center justify-between border-b bg-black/50 px-8 py-4 backdrop-blur">
          <div className="flex items-center gap-8">
            <div className="text-foreground/60 text-xs tracking-wider uppercase">
              Today
            </div>
            <div className="flex items-center gap-2 text-xs">
              <Wifi className="h-4 w-4" />
              <span className="text-foreground/60">84</span>
              <div className="ml-2 flex items-center gap-1">
                <div className="border-foreground/40 h-2 w-8 border">
                  <div className="bg-foreground/60 h-full w-[61%]" />
                </div>
                <span>610</span>
              </div>
            </div>
          </div>

          <div className="text-xs font-bold tracking-wider">12:05 HK</div>
        </div>

        {/* Speed Indicator & Navigation */}
        <div className="flex flex-1">
          {/* Left Column - Speedometer & Info */}
          <div className="border-foreground/10 w-[40%] border-r p-8">
            {/* Speedometer */}
            <div className="mb-8">
              <div className="mb-2 flex items-baseline gap-2">
                <div className="text-7xl leading-none font-bold">
                  {currentSpeed}
                </div>
                <div className="text-foreground/60 text-sm tracking-wider uppercase">
                  MPH
                </div>
              </div>
              <div className="text-foreground/40 mb-4 flex gap-4 text-[10px] tracking-wider uppercase">
                <span>P</span>
                <span>S</span>
                <span>N</span>
                <span>D</span>
              </div>
              <div className="text-foreground/60 text-xs">{maxSpeed} MAX</div>

              {/* Speed indicator line */}
              <div className="relative mt-4 flex items-center">
                <div className="text-xl">↗</div>
                <div className="ml-2 text-xs font-bold">620</div>
              </div>
            </div>

            {/* Stats Row */}
            <div className="border-foreground/10 mb-8 grid grid-cols-3 gap-4 border-t pt-6 text-[10px] tracking-wider uppercase">
              <div>
                <div className="text-foreground/60 mb-1">Today</div>
                <div className="text-foreground font-bold">100 KM</div>
              </div>
              <div>
                <div className="text-foreground/60 mb-1">Range</div>
                <div className="text-foreground font-bold">450 KM</div>
              </div>
              <div>
                <div className="text-foreground/60 mb-1">Charge</div>
                <div className="text-foreground font-bold">85%</div>
              </div>
              <div>
                <div className="text-foreground/60 mb-1">Power</div>
                <div className="text-foreground font-bold">250 KW</div>
              </div>
              <div>
                <div className="text-foreground/60 mb-1">Regen</div>
                <div className="text-foreground font-bold">35 KW</div>
              </div>
            </div>

            {/* Date & Calendar */}
            <div className="border-foreground/10 mb-6 border-t pt-6">
              <div className="text-foreground/80 mb-4 text-xs font-bold tracking-wider uppercase">
                Thursday November 3, 2019
              </div>

              <div className="text-foreground/60 mb-4 text-[10px] font-bold tracking-wider uppercase">
                Calendar
              </div>

              <div className="space-y-3">
                <div className="border-foreground/40 border-l-2 pl-3">
                  <div className="mb-1 text-xs font-bold">Music Weekly</div>
                  <div className="text-foreground/60 mb-1 flex items-center gap-2 text-xs">
                    <span>11:30AM</span>
                    <span>→</span>
                    <span>2:30PM</span>
                  </div>
                  <div className="text-foreground/40 text-[10px]">
                    Location: Studio A
                  </div>
                  <div className="text-foreground/40 text-[10px]">
                    Attendee: Team Members
                  </div>
                </div>

                <div className="border-foreground/40 border-l-2 pl-3">
                  <div className="mb-1 text-xs font-bold">
                    Studio Design Review
                  </div>
                  <div className="text-foreground/60 mb-1 flex items-center gap-2 text-xs">
                    <span>2:30</span>
                    <span>→</span>
                    <span>3:30PM</span>
                  </div>
                  <div className="text-foreground/40 text-[10px]">
                    Location: Studio B
                  </div>
                  <div className="text-foreground/40 text-[10px]">
                    Attendee: Design Team
                  </div>
                </div>
              </div>
            </div>

            {/* Weather */}
            <div className="border-foreground/10 border-t pt-6">
              <div className="text-foreground/60 mb-4 text-[10px] font-bold tracking-wider uppercase">
                Weather
              </div>
              <div className="grid grid-cols-6 gap-2">
                {weatherDays.map((day, i) => (
                  <div
                    key={i}
                    className="border-foreground/10 bg-foreground/5 flex flex-col items-center gap-2 border p-2 text-center"
                  >
                    <div className="text-[10px] font-bold">{day.day}</div>
                    <day.icon className="text-foreground/60 h-6 w-6" />
                    <div className="text-foreground/60 text-[10px]">
                      {day.temp}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* News */}
            <div className="border-foreground/10 mt-6 border-t pt-6">
              <div className="text-foreground/60 mb-4 text-[10px] font-bold tracking-wider uppercase">
                News
              </div>
              <div className="grid grid-cols-2 gap-3">
                {newsItems.map((item, i) => (
                  <div
                    key={i}
                    className="border-foreground/10 bg-foreground/5 border p-3"
                  >
                    <div className="mb-2 flex h-16 items-center justify-center text-3xl">
                      {item.image}
                    </div>
                    <div className="text-[10px] font-bold">{item.title}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Map & Route */}
          <div className="relative flex flex-1 flex-col">
            {/* Map View */}
            <div className="from-foreground/5 relative flex-1 bg-gradient-to-br to-transparent">
              {/* Grid pattern */}
              <svg
                className="absolute inset-0 h-full w-full opacity-20"
                viewBox="0 0 800 600"
              >
                <defs>
                  <pattern
                    id="mapGrid"
                    width="50"
                    height="50"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M 50 0 L 0 0 0 50"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="0.5"
                    />
                  </pattern>
                </defs>
                <rect width="800" height="600" fill="url(#mapGrid)" />
              </svg>

              {/* Route overlays - simplified road network */}
              <svg
                className="absolute inset-0 h-full w-full"
                viewBox="0 0 800 600"
              >
                <g
                  opacity="0.2"
                  stroke="currentColor"
                  strokeWidth="8"
                  fill="none"
                >
                  <path d="M 100 550 L 300 450 L 500 400 L 650 350" />
                  <path d="M 200 100 L 400 250 L 500 400" />
                  <path d="M 650 350 L 750 250" />
                </g>

                {/* Main route */}
                <path
                  d="M 100 550 L 300 450 L 500 400 L 650 350"
                  stroke="currentColor"
                  strokeWidth="3"
                  fill="none"
                  opacity="0.6"
                  strokeDasharray="10,5"
                />
              </svg>

              {/* Vehicle position */}
              <div className="absolute top-[58%] left-[62%]">
                <svg width="120" height="120" viewBox="0 0 120 120">
                  {/* Vehicle top-down view */}
                  <g transform="translate(60,60) rotate(-45)">
                    <rect
                      x="-15"
                      y="-30"
                      width="30"
                      height="60"
                      fill="currentColor"
                      opacity="0.8"
                    />
                    <circle cx="0" cy="0" r="3" fill="currentColor" />
                  </g>

                  {/* Range circles */}
                  <circle
                    cx="60"
                    cy="60"
                    r="40"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1"
                    opacity="0.2"
                  />
                  <circle
                    cx="60"
                    cy="60"
                    r="50"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1"
                    opacity="0.1"
                  />
                </svg>

                {/* Labels */}
                <div className="absolute top-0 -right-16 text-xs font-bold">
                  604
                </div>
                <div className="absolute -top-8 -left-12 text-xs font-bold">
                  602
                </div>
              </div>

              {/* Route instruction overlay */}
              <div className="border-foreground/20 absolute top-8 left-8 border bg-black/90 p-4">
                <div className="mb-2 flex items-center gap-3">
                  <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M19 12H5M12 5l-7 7 7 7"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <div>
                    <div className="text-xl font-bold">6.5 KM</div>
                  </div>
                </div>
                <div className="text-foreground/60 text-xs">
                  IN 450 M TAKE TURNING LEFT
                </div>
              </div>
            </div>

            {/* Media Player */}
            <div className="border-foreground/10 border-t bg-black/50 p-6 backdrop-blur">
              <div className="flex items-center gap-4">
                <div className="border-foreground/20 h-16 w-16 border bg-gradient-to-br from-purple-500/20 to-pink-500/20">
                  <div className="text-foreground/40 flex h-full items-center justify-center text-xs">
                    🎵
                  </div>
                </div>
                <div className="flex-1">
                  <div className="mb-1 text-sm font-bold tracking-wider uppercase">
                    PSYCHO
                  </div>
                  <div className="text-foreground/60 text-xs">Red Velvet</div>
                </div>
                <div className="flex items-center gap-3">
                  <button className="hover:text-foreground/80 transition-colors">
                    <SkipBack className="h-5 w-5" />
                  </button>
                  <button className="border-foreground/20 hover:bg-foreground/10 border p-3 transition-colors">
                    <Pause className="h-5 w-5" />
                  </button>
                  <button className="hover:text-foreground/80 transition-colors">
                    <SkipForward className="h-5 w-5" />
                  </button>
                  <button className="hover:text-foreground/80 transition-colors">
                    <Volume2 className="h-5 w-5" />
                  </button>
                  <button className="hover:text-foreground/80 transition-colors">
                    <svg
                      className="h-5 w-5"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <circle cx="12" cy="6" r="1" />
                      <circle cx="12" cy="12" r="1" />
                      <circle cx="12" cy="18" r="1" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
