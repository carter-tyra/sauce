"use client"

import * as React from "react"
import {
  ArrowLeft,
  Bluetooth,
  Cloud,
  Droplet,
  FastForward,
  Map,
  MoreVertical,
  Music,
  Pause,
  Phone,
  SkipBack,
  SkipForward,
  Volume2,
  Wind,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { HudButton } from "@/registry/sauce/ui/hud-button"
import { HudTirePressure } from "@/registry/sauce/ui/hud-tire-pressure"

export default function Page() {
  const [climateTemp, setClimateTemp] = React.useState(24)
  const [batteryLevel, setBatteryLevel] = React.useState(50)

  const quickActions = [
    { icon: Phone, label: "PHONE" },
    { icon: Music, label: "MUSIC" },
    { icon: Bluetooth, label: "BLUETOOTH" },
    { icon: Droplet, label: "HUMIDITY" },
    { icon: Wind, label: "CLIMATE" },
    { icon: Map, label: "MAPS" },
  ]

  return (
    <div className="text-foreground flex h-screen overflow-hidden bg-black font-mono">
      {/* Corner brackets */}
      <svg
        className="pointer-events-none absolute top-5 left-5 h-12 w-12"
        viewBox="0 0 48 48"
      >
        <line
          x1="0"
          y1="12"
          x2="0"
          y2="0"
          stroke="currentColor"
          strokeWidth="1"
          opacity="0.4"
        />
        <line
          x1="0"
          y1="0"
          x2="12"
          y2="0"
          stroke="currentColor"
          strokeWidth="1"
          opacity="0.4"
        />
      </svg>
      <svg
        className="pointer-events-none absolute top-5 right-5 h-12 w-12"
        viewBox="0 0 48 48"
      >
        <line
          x1="48"
          y1="12"
          x2="48"
          y2="0"
          stroke="currentColor"
          strokeWidth="1"
          opacity="0.4"
        />
        <line
          x1="48"
          y1="0"
          x2="36"
          y2="0"
          stroke="currentColor"
          strokeWidth="1"
          opacity="0.4"
        />
      </svg>
      <svg
        className="pointer-events-none absolute bottom-5 left-5 h-12 w-12"
        viewBox="0 0 48 48"
      >
        <line
          x1="0"
          y1="36"
          x2="0"
          y2="48"
          stroke="currentColor"
          strokeWidth="1"
          opacity="0.4"
        />
        <line
          x1="0"
          y1="48"
          x2="12"
          y2="48"
          stroke="currentColor"
          strokeWidth="1"
          opacity="0.4"
        />
      </svg>
      <svg
        className="pointer-events-none absolute right-5 bottom-5 h-12 w-12"
        viewBox="0 0 48 48"
      >
        <line
          x1="48"
          y1="36"
          x2="48"
          y2="48"
          stroke="currentColor"
          strokeWidth="1"
          opacity="0.4"
        />
        <line
          x1="48"
          y1="48"
          x2="36"
          y2="48"
          stroke="currentColor"
          strokeWidth="1"
          opacity="0.4"
        />
      </svg>

      {/* Header */}
      <div className="border-foreground/10 absolute top-0 right-0 left-0 z-10 border-b bg-black/50 p-6 text-center backdrop-blur">
        <h1 className="text-2xl font-bold tracking-[0.3em] uppercase">AXION</h1>
      </div>

      {/* Left Panel */}
      <div className="border-foreground/10 bg-background/30 w-[42%] border-r p-8 pt-24">
        {/* Vehicle Model */}
        <div className="mb-8 flex items-center justify-between">
          <h2 className="text-sm font-bold tracking-wider uppercase">
            AXION VERGE
          </h2>
          <HudButton
            variant="ghost"
            className="text-foreground/60 hover:text-foreground transition-colors"
          >
            <MoreVertical className="h-5 w-5" />
          </HudButton>
        </div>

        {/* Vehicle Image */}
        <div className="border-foreground/10 bg-foreground/5 mb-8 flex h-48 items-center justify-center border">
          <div className="text-center">
            <div className="mb-4 text-6xl opacity-20">🚗</div>
            <div className="text-foreground/40 text-xs">[Vehicle Render]</div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="mb-8 grid grid-cols-3 gap-6">
          <div>
            <div className="text-foreground/60 mb-2 text-xs tracking-wider uppercase">
              Driven
            </div>
            <div className="text-lg font-bold">720 KM</div>
          </div>
          <div>
            <div className="text-foreground/60 mb-2 text-xs tracking-wider uppercase">
              Full Capacity
            </div>
            <div className="text-lg font-bold">95.0 KWH</div>
          </div>
          <div>
            <div className="text-foreground/60 mb-2 text-xs tracking-wider uppercase">
              Brake Fluid
            </div>
            <div className="text-lg font-bold">96%</div>
          </div>
        </div>

        {/* Battery Section */}
        <div className="border-foreground/10 mb-8 border-t pt-6">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-foreground/60 text-xs tracking-wider uppercase">
              Battery - ({batteryLevel}%)
            </span>
          </div>
          <div className="mb-3 flex gap-0.5">
            {Array.from({ length: 50 }).map((_, i) => (
              <div
                key={i}
                className={cn(
                  "h-8 flex-1",
                  i < batteryLevel / 2 ? "bg-foreground/80" : "bg-foreground/10"
                )}
              />
            ))}
          </div>
          <div className="flex justify-between text-xs">
            <div>
              <span className="text-foreground/60">Estimated Range </span>
              <span className="text-foreground font-bold">278.4 KM</span>
            </div>
            <div>
              <span className="text-foreground/60">Capacity </span>
              <span className="text-foreground font-bold">190.0 KWH</span>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="grid grid-cols-2 gap-6">
          {/* Charging Stations */}
          <div>
            <div className="mb-3 text-xs font-bold tracking-wider uppercase">
              Charging Stations
            </div>
            <div className="text-foreground/60 mb-2 text-xs">
              Nearest Stations in 3 KM
            </div>
            <HudButton
              variant="link"
              className="hover:text-foreground/80 text-xs font-bold tracking-wider uppercase underline underline-offset-2 transition-colors"
            >
              Show Navigations
            </HudButton>
            <div className="mt-4">
              <svg viewBox="0 0 100 120" className="h-32 w-full opacity-40">
                {/* Simplified charging station illustration */}
                <rect
                  x="20"
                  y="40"
                  width="25"
                  height="60"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                />
                <rect
                  x="55"
                  y="40"
                  width="25"
                  height="60"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                />
                <circle
                  cx="32.5"
                  cy="70"
                  r="8"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                />
                <circle
                  cx="67.5"
                  cy="70"
                  r="8"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                />
                <path d="M 30 30 L 35 40 L 25 40 Z" fill="currentColor" />
                <path d="M 65 30 L 70 40 L 60 40 Z" fill="currentColor" />
              </svg>
            </div>
          </div>

          {/* Tire Pressure */}
          <div>
            <div className="mb-3 text-xs font-bold tracking-wider uppercase">
              Tire Pressure
            </div>
            <HudTirePressure pressure={40} maxPressure={50} />
          </div>
        </div>
      </div>

      {/* Right Panel */}
      <div className="flex flex-1 flex-col pt-24">
        {/* Navigation Map */}
        <div className="border-foreground/10 bg-foreground/5 relative h-80 border-b">
          {/* Simplified map background */}
          <svg className="h-full w-full opacity-30" viewBox="0 0 800 400">
            <defs>
              <pattern
                id="grid"
                width="40"
                height="40"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 40 0 L 0 0 0 40"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="0.5"
                />
              </pattern>
            </defs>
            <rect width="800" height="400" fill="url(#grid)" />
          </svg>

          {/* Route overlay */}
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 800 400">
            <path
              d="M 100 350 L 200 300 L 350 250 L 500 200 L 650 150"
              stroke="currentColor"
              strokeWidth="4"
              fill="none"
              opacity="0.6"
            />
            <circle
              cx="650"
              cy="150"
              r="20"
              fill="currentColor"
              opacity="0.8"
            />
            <path
              d="M 650 130 L 650 170 M 630 150 L 670 150"
              stroke="black"
              strokeWidth="3"
            />
          </svg>

          {/* Navigation info overlay */}
          <div className="border-foreground/20 absolute top-8 left-8 border bg-black/90 p-4">
            <div className="mb-2 flex items-center gap-3">
              <ArrowLeft className="h-8 w-8" />
              <div>
                <div className="text-xl font-bold">6.5 KM</div>
                <div className="text-foreground/60 text-xs">
                  IN 450 M TAKE TURNING LEFT
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Time/Destination */}
        <div className="border-foreground/10 bg-background/20 border-b px-8 py-6">
          <div className="flex items-baseline justify-between">
            <div>
              <div className="text-3xl font-bold">10 MINUTES</div>
              <div className="text-foreground/60 mt-1 text-xs">
                ON THE WAY TO{" "}
                <span className="text-foreground font-bold">
                  EMPIRE STATE BUILDING
                </span>
              </div>
            </div>
            <div className="flex gap-2">
              <HudButton
                variant="ghost"
                className="border-foreground/20 hover:bg-foreground/10 border p-3 transition-colors"
              >
                <Volume2 className="h-5 w-5" />
              </HudButton>
              <HudButton
                variant="ghost"
                className="border-foreground/20 hover:bg-foreground/10 border p-3 transition-colors"
              >
                <MoreVertical className="h-5 w-5" />
              </HudButton>
              <HudButton
                variant="ghost"
                className="border-foreground/20 hover:bg-foreground/10 border p-3 transition-colors"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M3 8L12 3L21 8V16L12 21L3 16V8Z"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                </svg>
              </HudButton>
            </div>
          </div>
        </div>

        {/* Quick Actions Grid */}
        <div className="border-foreground/10 grid flex-1 grid-cols-2 border-b">
          {quickActions.map((action, i) => (
            <HudButton
              variant="ghost"
              key={i}
              className={cn(
                "border-foreground/10 hover:bg-foreground/5 flex flex-col items-center justify-center gap-3 p-8 transition-colors",
                i % 2 === 0 && "border-r"
              )}
            >
              <action.icon className="h-8 w-8" />
              <span className="text-xs font-bold tracking-wider uppercase">
                {action.label}
              </span>
            </HudButton>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="border-foreground/10 bg-foreground/10 grid grid-cols-2 gap-px border-t">
          {/* Climate Control */}
          <div className="bg-background/20 p-6">
            <div className="mb-4 flex items-start justify-between">
              <div>
                <div className="mb-1 text-xs font-bold tracking-wider uppercase">
                  Climate
                </div>
                <div className="text-foreground/60 text-xs">Interior: 24°C</div>
              </div>
              <Cloud className="text-foreground/40 h-8 w-8" />
            </div>

            <div className="mb-4 text-5xl font-bold">{climateTemp}°C</div>

            <div className="text-foreground/60 mb-2 text-xs tracking-wider uppercase">
              Windows Closed
            </div>

            <div className="flex items-center gap-4">
              <span className="text-foreground/60 text-xs">10°C</span>
              <div className="relative flex-1">
                <input
                  type="range"
                  min="10"
                  max="40"
                  value={climateTemp}
                  onChange={(e) => setClimateTemp(Number(e.target.value))}
                  className="bg-foreground/20 h-1 w-full cursor-pointer appearance-none outline-none"
                  style={{
                    background: `linear-gradient(to right, rgba(255,255,255,0.6) 0%, rgba(255,255,255,0.6) ${((climateTemp - 10) / 30) * 100}%, rgba(255,255,255,0.2) ${((climateTemp - 10) / 30) * 100}%, rgba(255,255,255,0.2) 100%)`,
                  }}
                />
              </div>
              <span className="text-foreground/60 text-xs">40°C</span>
            </div>
          </div>

          {/* Media Player */}
          <div className="bg-background/20 p-6">
            <div className="mb-4 flex gap-4">
              <div className="border-foreground/20 bg-foreground/5 h-24 w-24 border">
                <div className="text-foreground/40 flex h-full items-center justify-center text-xs">
                  [Album Art]
                </div>
              </div>
              <div className="flex-1">
                <div className="mb-1 text-sm font-bold uppercase">IRIS</div>
                <div className="text-foreground/60 mb-3 text-xs">
                  GOO GOO DOLLS
                </div>

                {/* Progress bar */}
                <div className="text-foreground/60 mb-2 flex items-center gap-2 text-[10px]">
                  <span>1:35</span>
                  <div className="bg-foreground/20 h-1 flex-1">
                    <div className="bg-foreground/60 h-full w-[45%]" />
                  </div>
                  <span>3:35</span>
                </div>

                {/* Controls */}
                <div className="flex items-center gap-2">
                  <HudButton
                    variant="ghost"
                    className="text-foreground/60 hover:text-foreground transition-colors"
                  >
                    <Volume2 className="h-3 w-3" />
                  </HudButton>
                  <HudButton
                    variant="ghost"
                    className="text-foreground/60 hover:text-foreground transition-colors"
                  >
                    <SkipBack className="h-3 w-3" />
                  </HudButton>
                  <HudButton
                    variant="ghost"
                    className="text-foreground/60 hover:text-foreground transition-colors"
                  >
                    <Pause className="h-4 w-4" />
                  </HudButton>
                  <HudButton
                    variant="ghost"
                    className="text-foreground/60 hover:text-foreground transition-colors"
                  >
                    <SkipForward className="h-3 w-3" />
                  </HudButton>
                  <HudButton
                    variant="ghost"
                    className="text-foreground/60 hover:text-foreground transition-colors"
                  >
                    <FastForward className="h-3 w-3" />
                  </HudButton>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
