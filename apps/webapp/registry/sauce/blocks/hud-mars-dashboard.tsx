"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { HudCircularProgress } from "@/registry/sauce/ui/hud-circular-progress"
import { HudContainer } from "@/registry/sauce/ui/hud-container"
import { HudRadarScan } from "@/registry/sauce/ui/hud-radar-scan"

export interface HudMarsDashboardProps
  extends React.HTMLAttributes<HTMLDivElement> {
  planetImage?: string
  planetName?: string
  subtitle?: string
  description?: string
}

export function HudMarsDashboard({
  className,
  planetImage = "/mars.jpg",
  planetName = "MARS",
  subtitle = "CHECKING THE SUBSOIL FROM THE PLANET",
  description = "MINERAL EXPLORATION",
  ...props
}: HudMarsDashboardProps) {
  const [progress, setProgress] = React.useState(60)

  return (
    <div
      className={cn(
        "text-foreground relative h-screen min-h-screen w-full overflow-hidden bg-black pt-[100px] font-mono",
        className
      )}
      {...props}
    >
      {/* Background stars/space effect */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[length:40px_40px]" />

      {/* Main frame border */}
      <div className="border-foreground/20 absolute inset-0 border-2">
        {/* Corner targets */}
        {[
          [10, 10],
          [10, -10],
          [-10, 10],
          [-10, -10],
        ].map(([x, y], i) => (
          <svg
            key={i}
            className="absolute"
            style={{
              [x > 0 ? "left" : "right"]: Math.abs(x),
              [y > 0 ? "top" : "bottom"]: Math.abs(y),
            }}
            width="40"
            height="40"
            viewBox="0 0 40 40"
          >
            <line
              x1="20"
              y1="0"
              x2="20"
              y2="15"
              stroke="currentColor"
              strokeWidth="1"
              opacity="0.6"
            />
            <line
              x1="0"
              y1="20"
              x2="15"
              y2="20"
              stroke="currentColor"
              strokeWidth="1"
              opacity="0.6"
            />
            <line
              x1="20"
              y1="25"
              x2="20"
              y2="40"
              stroke="currentColor"
              strokeWidth="1"
              opacity="0.6"
            />
            <line
              x1="25"
              y1="20"
              x2="40"
              y2="20"
              stroke="currentColor"
              strokeWidth="1"
              opacity="0.6"
            />
            <circle cx="20" cy="20" r="3" fill="currentColor" opacity="0.6" />
          </svg>
        ))}
      </div>

      {/* Top header */}
      <div className="border-foreground/20 relative z-10 flex items-center justify-between border-b px-8 py-4">
        {/* Left decorative lines */}
        <div className="flex items-center gap-2">
          {Array.from({ length: 20 }).map((_, i) => (
            <div key={i} className="bg-foreground/40 h-px w-2" />
          ))}
        </div>

        {/* Center - Planet logo and name */}
        <div className="flex items-center gap-4">
          <div className="border-foreground/40 relative h-12 w-12 overflow-hidden rounded-full border">
            <div className="h-full w-full bg-gradient-to-br from-orange-600 to-red-800" />
          </div>
          <div>
            <div className="text-2xl font-bold tracking-widest uppercase">
              {planetName}
            </div>
            <div className="bg-foreground/20 h-px w-full" />
          </div>
        </div>

        {/* Right decorative triangle */}
        <div className="flex items-center gap-2">
          <svg width="40" height="40" viewBox="0 0 40 40">
            <polygon
              points="20,5 35,35 5,35"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              opacity="0.4"
            />
          </svg>
        </div>
      </div>

      {/* Main content area */}
      <div className="relative z-10 grid h-[calc(100vh-80px)] grid-cols-12 gap-4 p-8">
        {/* Left sidebar - Progress gauge */}
        <div className="col-span-2 space-y-4">
          <div className="border-foreground/20 bg-background/5 border p-4">
            <div className="mb-6 text-center text-6xl font-bold">
              {progress}%
            </div>
            <div className="flex justify-center">
              <HudCircularProgress
                rings={[
                  { value: progress, max: 100, color: "currentColor" },
                  { value: 75, max: 100, color: "currentColor" },
                ]}
                size={150}
                strokeWidth={8}
                showValues={false}
                animate
              />
            </div>
          </div>

          {/* Measurement bars */}
          <div className="border-foreground/20 bg-background/5 space-y-2 border p-3">
            {[90, 65, 45, 30].map((val, i) => (
              <div key={i} className="flex items-center gap-2">
                <div className="bg-foreground/10 h-1 flex-1">
                  <div
                    className="bg-foreground/60 h-full transition-all"
                    style={{ width: `${val}%` }}
                  />
                </div>
                <span className="text-[10px] opacity-60">{val}%</span>
              </div>
            ))}
          </div>

          {/* Weight display */}
          <div className="border-foreground/20 bg-background/5 border p-3">
            <div className="text-[10px] uppercase opacity-60">WEIGHT</div>
            <div className="text-sm font-bold">2.46 KG</div>
            <div className="text-[10px] uppercase opacity-60">M: 17 KG</div>
          </div>

          {/* Temperature */}
          <div className="border-foreground/20 bg-background/5 border p-3">
            <div className="text-[10px] uppercase opacity-60">
              AVERAGE TEMPERATURE
            </div>
            <div className="text-sm font-bold">2°14'C KG</div>
            <div className="text-[10px] uppercase opacity-60">M: 118°C</div>
          </div>
        </div>

        {/* Center area - Main display */}
        <div className="col-span-8 flex flex-col">
          {/* Subtitle text */}
          <div className="mb-4 text-center">
            <div className="text-foreground-secondary font-mono text-xs tracking-[-0.03em] uppercase opacity-60">
              {subtitle}
            </div>
            <div className="text-foreground-secondary font-mono text-xs tracking-[-0.03em] uppercase opacity-40">
              FROM THE PLANET
            </div>
          </div>

          {/* Large planet name */}
          <div className="mb-4 text-center">
            <h1 className="font-mono text-[12rem] leading-none tracking-[-0.03em]">
              {planetName}
            </h1>
            <div className="text-foreground-secondary font-mono text-sm tracking-[-0.03em] uppercase opacity-60">
              {description}
            </div>
          </div>

          {/* Planet image with overlays */}
          <div className="relative flex-1">
            {/* Mars image placeholder */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative h-[500px] w-[500px]">
                {/* Planet sphere */}
                <div className="border-foreground/20 h-full w-full overflow-hidden rounded-full border bg-gradient-to-br from-orange-500 via-red-600 to-orange-800 shadow-[0_0_100px_rgba(255,100,0,0.3)]">
                  {/* Texture overlay */}
                  <div className="h-full w-full bg-[radial-gradient(circle_at_30%_30%,rgba(255,150,0,0.3),transparent_50%)]" />
                </div>

                {/* Globe grid overlay */}
                <svg
                  className="absolute inset-0 h-full w-full"
                  viewBox="0 0 500 500"
                >
                  <defs>
                    <clipPath id="circleClip">
                      <circle cx="250" cy="250" r="250" />
                    </clipPath>
                  </defs>
                  <g clipPath="url(#circleClip)" opacity="0.3">
                    {/* Latitude lines */}
                    {[0.2, 0.35, 0.5, 0.65, 0.8].map((pos, i) => (
                      <ellipse
                        key={`lat-${i}`}
                        cx="250"
                        cy={pos * 500}
                        rx="240"
                        ry={20 + Math.abs(0.5 - pos) * 40}
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="0.5"
                      />
                    ))}
                    {/* Longitude lines */}
                    {[0.15, 0.3, 0.45, 0.6, 0.75, 0.9].map((pos, i) => (
                      <ellipse
                        key={`lon-${i}`}
                        cx={pos * 500}
                        cy="250"
                        rx={20 + Math.abs(0.5 - pos) * 40}
                        ry="240"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="0.5"
                      />
                    ))}
                  </g>
                </svg>

                {/* Data callout - Top left */}
                <div className="absolute top-[100px] left-[-120px]">
                  <div className="border-foreground/40 relative border bg-black/80 px-3 py-2">
                    <div className="text-[10px] uppercase opacity-60">
                      DIA. 624 KM
                    </div>
                    <div className="text-xs font-bold">OLYMPUS MONS</div>
                    <svg
                      className="absolute top-1/2 left-full -translate-y-1/2"
                      width="60"
                      height="2"
                    >
                      <line
                        x1="0"
                        y1="1"
                        x2="60"
                        y2="1"
                        stroke="currentColor"
                        strokeWidth="1"
                        opacity="0.4"
                      />
                      <circle
                        cx="55"
                        cy="1"
                        r="2"
                        fill="currentColor"
                        opacity="0.6"
                      />
                    </svg>
                  </div>
                </div>

                {/* Data callout - Center */}
                <div className="absolute top-[150px] left-1/2 -translate-x-1/2">
                  <div className="border-foreground/40 relative border bg-black/90 px-4 py-2 text-center">
                    <div className="text-xs font-bold">LEN 3000 KM</div>
                    <div className="text-[10px] uppercase opacity-60">
                      VALLES MARINERIS
                    </div>
                    <div className="bg-foreground/40 absolute top-full left-1/2 h-12 w-px -translate-x-1/2" />
                    <div className="border-foreground/60 absolute top-[calc(100%+48px)] left-1/2 h-2 w-2 -translate-x-1/2 rounded-full border" />
                  </div>
                </div>

                {/* Radar scan overlay - Bottom right */}
                <div className="absolute right-[-80px] bottom-[-80px]">
                  <HudRadarScan
                    size={180}
                    rings={3}
                    scanSpeed={4}
                    showLabels={false}
                    blips={[
                      { id: "1", angle: 45, distance: 0.6, pulse: true },
                      { id: "2", angle: 120, distance: 0.8 },
                      { id: "3", angle: 280, distance: 0.4 },
                    ]}
                  />
                </div>

                {/* Circular gauge - Right side */}
                <div className="absolute right-[-150px] bottom-[50px]">
                  <div className="relative h-32 w-32">
                    <svg
                      className="h-full w-full -rotate-90"
                      viewBox="0 0 100 100"
                    >
                      <circle
                        cx="50"
                        cy="50"
                        r="40"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        opacity="0.2"
                      />
                      <circle
                        cx="50"
                        cy="50"
                        r="40"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeDasharray={`${(79 / 100) * (2 * Math.PI * 40)} ${2 * Math.PI * 40}`}
                        opacity="0.8"
                      />
                      <circle
                        cx="50"
                        cy="50"
                        r="35"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1"
                        opacity="0.1"
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <div className="text-2xl font-bold">79%</div>
                      <div className="text-[8px] uppercase opacity-60">
                        NITROGEN
                      </div>
                    </div>
                  </div>
                </div>

                {/* Small circular gauge - Left side */}
                <div className="absolute bottom-[120px] left-[-120px]">
                  <div className="relative h-24 w-24">
                    <svg
                      className="h-full w-full -rotate-90"
                      viewBox="0 0 100 100"
                    >
                      <circle
                        cx="50"
                        cy="50"
                        r="35"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        opacity="0.2"
                      />
                      <circle
                        cx="50"
                        cy="50"
                        r="35"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeDasharray={`${(50 / 100) * (2 * Math.PI * 35)} ${2 * Math.PI * 35}`}
                        opacity="0.8"
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-xl font-bold">50%</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom data bar */}
          <div className="border-foreground/20 mt-4 grid grid-cols-3 gap-4 border-t pt-4">
            <div className="border-foreground/20 bg-background/5 border px-4 py-2">
              <div className="text-[10px] uppercase opacity-60">DIAMETER</div>
              <div className="text-sm font-bold">6.781 KM</div>
            </div>
            <div className="border-foreground/20 bg-background/5 border px-4 py-2">
              <div className="text-[10px] uppercase opacity-60">AREA</div>
              <div className="flex items-center justify-between">
                <div className="bg-foreground/20 h-1 flex-1" />
              </div>
            </div>
            <div className="border-foreground/20 bg-background/5 border px-4 py-2">
              <div className="text-[10px] uppercase opacity-60">
                TEMPERATURE
              </div>
              <div className="text-sm font-bold">-63 C</div>
            </div>
          </div>

          {/* Large number display */}
          <div className="mt-4 text-center">
            <div className="text-5xl font-bold tracking-[0.2em]">
              230.002.356
            </div>
          </div>
        </div>

        {/* Right sidebar */}
        <div className="col-span-2 space-y-4">
          <div className="border-foreground/20 bg-background/5 border p-4">
            <div className="mb-2 text-xs font-bold tracking-wider uppercase">
              CHARACTERISTICS
            </div>
            <div className="space-y-3 text-[10px]">
              <div>
                <div className="opacity-60">DISTANCE WITH PLANET EARTH</div>
                <div className="font-bold">54.6 MILLONES DE KM</div>
              </div>
            </div>
          </div>

          {/* Percentage indicators */}
          <div className="space-y-2">
            <div className="border-foreground/20 bg-background/5 border p-3">
              <div className="mb-1 flex items-center justify-between">
                <span className="text-[10px] uppercase opacity-60">CO₂</span>
                <span className="text-sm font-bold">21%</span>
              </div>
              <div className="bg-foreground/10 h-1">
                <div className="bg-foreground/60 h-full w-[21%]" />
              </div>
            </div>
            <div className="border-foreground/20 bg-background/5 border p-3">
              <div className="mb-1 flex items-center justify-between">
                <span className="text-[10px] uppercase opacity-60">O₂</span>
                <span className="text-sm font-bold">13%</span>
              </div>
              <div className="bg-foreground/10 h-1">
                <div className="bg-foreground/60 h-full w-[13%]" />
              </div>
            </div>
          </div>

          {/* Mini line graph */}
          <div className="border-foreground/20 bg-background/5 border p-3">
            <div className="mb-2 text-[10px] uppercase opacity-60">
              Activity
            </div>
            <svg className="h-12 w-full" viewBox="0 0 100 40">
              <polyline
                points="0,30 20,25 40,28 60,15 80,20 100,10"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
                opacity="0.6"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* Bottom label */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-center">
        <div className="text-xs tracking-[0.3em] uppercase opacity-60">
          UI/UX DESIGN
        </div>
        <div className="mt-1 flex justify-center gap-1">
          {Array.from({ length: 15 }).map((_, i) => (
            <div key={i} className="bg-foreground/40 h-px w-3" />
          ))}
        </div>
      </div>
    </div>
  )
}
