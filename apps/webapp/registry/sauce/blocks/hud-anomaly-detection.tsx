"use client"

import * as React from "react"
import { AlertTriangle, ChevronDown } from "lucide-react"

import { cn } from "@/lib/utils"
import { HudBadge } from "@/registry/sauce/ui/hud-badge"
import { HudButton } from "@/registry/sauce/ui/hud-button"
import { HudContainer } from "@/registry/sauce/ui/hud-container"
import { HudGlobeThree } from "@/registry/sauce/ui/hud-globe-three"

export interface HudAnomalyDetectionProps
  extends React.HTMLAttributes<HTMLDivElement> {
  title?: string
}

export function HudAnomalyDetection({
  className,
  title = "GLOBAL THREAT DETECTION",
  ...props
}: HudAnomalyDetectionProps) {
  const [timeRange, setTimeRange] = React.useState<"1day" | "1week" | "1month">(
    "1day"
  )
  const [selectedAnomaly, setSelectedAnomaly] = React.useState(0)

  const anomalies = [
    {
      id: "ANO-001",
      location: "Fukushima, Japan",
      lat: 37.4219,
      lng: 141.0327,
      description: "high radiation levels detected near perimeter zone",
      severity: "critical",
      timeAgo: "2m ago",
      image: "/images/anomaly-radiation.jpg",
    },
    {
      id: "ANO-002",
      location: "Cairo, Egypt",
      lat: 30.0444,
      lng: 31.2357,
      description: "massive electromagnetic pulse surge detected",
      severity: "high",
      timeAgo: "5m ago",
      image: "/images/anomaly-emp.jpg",
    },
    {
      id: "ANO-003",
      location: "Arecibo, Puerto Rico",
      lat: 18.3464,
      lng: -66.7528,
      description: "unidentified narrowband signal detected again",
      severity: "medium",
      timeAgo: "8m ago",
      image: null,
    },
    {
      id: "ANO-004",
      location: "Sahara Desert, Algeria",
      lat: 23.4162,
      lng: 25.6628,
      description: "sudden unexplained thermal spike registered",
      severity: "high",
      timeAgo: "12m ago",
      image: null,
    },
    {
      id: "ANO-005",
      location: "Reykjavik, Iceland",
      lat: 64.1466,
      lng: -21.9426,
      description: "expanding magnetic field anomaly observed",
      severity: "medium",
      timeAgo: "15m ago",
      image: null,
    },
    {
      id: "ANO-006",
      location: "CERN, Switzerland",
      lat: 46.2333,
      lng: 6.0557,
      description: "ionizing particle burst anomaly",
      severity: "low",
      timeAgo: "19m ago",
      image: null,
    },
  ]

  const detectionZones = [
    { region: "North America", count: 47, angle: 0, distance: 0.7 },
    { region: "Europe", count: 31, angle: 45, distance: 0.5 },
    { region: "Asia", count: 84, angle: 90, distance: 0.8 },
    { region: "South America", count: 27, angle: 180, distance: 0.6 },
    { region: "Africa", count: 18, angle: 225, distance: 0.4 },
    { region: "Oceania", count: 14, angle: 315, distance: 0.5 },
  ]

  const frequencyData = [
    15, 28, 42, 35, 52, 48, 38, 45, 55, 48, 35, 42, 38, 45, 35, 28,
  ]

  const timelineData = Array.from({ length: 48 }, (_, i) => ({
    hour: i,
    value: Math.random() * 60 + 20,
  }))

  const markers = anomalies.slice(0, 6).map((anomaly) => ({
    lat: anomaly.lat,
    lng: anomaly.lng,
    label: anomaly.location.split(",")[0],
    color:
      anomaly.severity === "critical"
        ? "#ef4444"
        : anomaly.severity === "high"
          ? "#f59e0b"
          : "#6b7280",
    pulse: anomaly.severity === "critical",
  }))

  return (
    <div
      className={cn(
        "text-foreground flex h-screen overflow-hidden bg-black font-mono",
        className
      )}
      {...props}
    >
      {/* Left Sidebar */}
      <div className="border-foreground/10 bg-background/50 w-80 border-r p-6">
        {/* System Status */}
        <div className="mb-6">
          <div className="mb-4 flex items-center gap-2">
            <div className="bg-foreground/40 h-8 w-1" />
            <h3 className="text-sm font-bold tracking-wider uppercase">
              System Status
            </h3>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-foreground/60 text-xs">
                Total Detections
              </span>
              <span className="font-bold">299</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-foreground/60 text-xs">Active Signals</span>
              <span className="font-bold">2,214</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-foreground/60 text-xs">
                Samples Analyzed
              </span>
              <span className="font-bold">11,270</span>
            </div>
          </div>
        </div>

        {/* Frequency Analyser */}
        <div className="mb-6">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-sm font-bold tracking-wider uppercase">
              Frequency Analyser
            </h3>
            <span className="text-foreground/60 text-xs">kHz</span>
          </div>
          <div className="border-foreground/10 bg-foreground/5 h-24 border p-2">
            <div className="flex h-full items-end justify-between gap-0.5">
              {frequencyData.map((value, i) => (
                <div
                  key={i}
                  className="bg-foreground/60 hover:bg-foreground/80 flex-1 transition-all"
                  style={{ height: `${value}%` }}
                />
              ))}
            </div>
          </div>
          <div className="text-foreground/60 mt-2 flex justify-between text-[10px]">
            <span>0.1</span>
            <span>ACTIVE BAND</span>
            <span>10.0</span>
          </div>
        </div>

        {/* Detection Zones */}
        <div className="mb-6">
          <h3 className="mb-4 text-sm font-bold tracking-wider uppercase">
            Detection Zones
          </h3>
          <div className="relative mx-auto aspect-square w-full">
            <svg viewBox="0 0 200 200" className="h-full w-full">
              {/* Radar circles */}
              {[0.3, 0.5, 0.7, 1].map((scale) => (
                <circle
                  key={scale}
                  cx="100"
                  cy="100"
                  r={80 * scale}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="0.5"
                  opacity="0.2"
                />
              ))}
              {/* Radar lines */}
              {[0, 45, 90, 135].map((angle) => (
                <line
                  key={angle}
                  x1="100"
                  y1="100"
                  x2={100 + Math.cos((angle * Math.PI) / 180) * 80}
                  y2={100 + Math.sin((angle * Math.PI) / 180) * 80}
                  stroke="currentColor"
                  strokeWidth="0.5"
                  opacity="0.2"
                />
              ))}
              {/* Detection points */}
              {detectionZones.map((zone, i) => {
                const x =
                  100 +
                  Math.cos((zone.angle * Math.PI) / 180) * (zone.distance * 80)
                const y =
                  100 +
                  Math.sin((zone.angle * Math.PI) / 180) * (zone.distance * 80)
                return (
                  <g key={i}>
                    <circle
                      cx={x}
                      cy={y}
                      r="3"
                      fill="currentColor"
                      opacity="0.8"
                    />
                    <circle
                      cx={x}
                      cy={y}
                      r="5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1"
                      opacity="0.4"
                    />
                  </g>
                )
              })}
              {/* Center dot */}
              <circle cx="100" cy="100" r="2" fill="currentColor" />
            </svg>
          </div>
          <div className="mt-4 space-y-1.5">
            {detectionZones.map((zone) => (
              <div
                key={zone.region}
                className="flex items-center justify-between text-xs"
              >
                <span className="text-foreground/60">{zone.region}</span>
                <span className="font-bold">{zone.count}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Timeline Chart */}
        <div className="mt-auto">
          <div className="border-foreground/10 h-16 border-t pt-2">
            <div className="flex h-full items-end justify-between gap-px">
              {timelineData.map((data, i) => (
                <div
                  key={i}
                  className="bg-foreground/40 flex-1"
                  style={{ height: `${(data.value / 80) * 100}%` }}
                />
              ))}
            </div>
          </div>
          <div className="text-foreground/60 mt-1 flex justify-between text-[9px]">
            <span>00:00PM</span>
            <span>01:00PM</span>
            <span>02:00PM</span>
            <span>03:00PM</span>
            <span>04:00PM</span>
            <span>05:00PM</span>
            <span>06:00PM</span>
            <span>07:00PM</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex flex-1 flex-col">
        {/* Header */}
        <div className="border-foreground/10 bg-background/30 border-b px-8 py-6">
          <h1 className="mb-4 text-2xl font-bold tracking-wider uppercase">
            Anomalies Over Time
          </h1>
          <div className="flex gap-2">
            {(["1day", "1week", "1month"] as const).map((range) => (
              <button
                key={range}
                onClick={() => setTimeRange(range)}
                className={cn(
                  "border px-4 py-2 text-xs font-bold uppercase transition-colors",
                  timeRange === range
                    ? "border-foreground/40 bg-foreground/10"
                    : "border-foreground/20 hover:border-foreground/30"
                )}
              >
                {range === "1day"
                  ? "1 Day"
                  : range === "1week"
                    ? "1 Week"
                    : "1 Month"}
              </button>
            ))}
          </div>
        </div>

        {/* Globe Container */}
        <div className="relative flex flex-1 items-center justify-center overflow-hidden p-8">
          {/* Background grid */}
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px]" />

          {/* Globe */}
          <div className="relative">
            <HudGlobeThree
              markers={markers}
              autoRotate
              rotationSpeed={0.0005}
            />

            {/* Featured Anomaly Overlay */}
            {selectedAnomaly !== null && (
              <div className="border-foreground/20 absolute top-1/2 right-[-120px] w-64 -translate-y-1/2 border bg-black/90 backdrop-blur">
                {anomalies[selectedAnomaly].image && (
                  <div className="border-foreground/20 bg-foreground/5 h-32 w-full border-b">
                    <div className="text-foreground/40 flex h-full items-center justify-center text-xs">
                      [Incident Imagery]
                    </div>
                  </div>
                )}
                <div className="p-4">
                  <div className="text-foreground mb-3 text-xs">
                    {anomalies[selectedAnomaly].description}
                  </div>
                  <HudButton variant="outline" className="w-full" corners="all">
                    Investigate
                  </HudButton>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Right Sidebar - Anomaly Feed */}
      <div className="border-foreground/10 bg-background/50 w-96 border-l">
        <div className="border-foreground/10 border-b p-6">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold tracking-wider uppercase">
              Global Anomaly Feed
            </h3>
            <HudBadge variant="destructive">{anomalies.length}</HudBadge>
          </div>
          <div className="text-foreground/60 mt-2 text-xs">
            {
              anomalies.filter(
                (a) => a.severity === "critical" || a.severity === "high"
              ).length
            }{" "}
            new in the last 24 hours
          </div>
        </div>

        <div className="h-[calc(100vh-120px)] overflow-y-auto">
          {anomalies.map((anomaly, index) => (
            <button
              key={anomaly.id}
              onClick={() => setSelectedAnomaly(index)}
              className={cn(
                "border-foreground/10 hover:bg-foreground/5 w-full border-b p-6 text-left transition-colors",
                selectedAnomaly === index && "bg-foreground/10"
              )}
            >
              <div className="mb-3 flex items-start justify-between">
                <div>
                  <div className="text-foreground/60 mb-1 text-xs">
                    {anomaly.location}
                  </div>
                  <div className="text-foreground/40 text-xs">
                    {anomaly.timeAgo}
                  </div>
                </div>
                <HudBadge
                  variant={
                    anomaly.severity === "critical"
                      ? "destructive"
                      : anomaly.severity === "high"
                        ? "default"
                        : "outline"
                  }
                  className="text-[9px]"
                >
                  {anomaly.severity}
                </HudBadge>
              </div>

              <div className="text-foreground mb-4 text-sm">
                {anomaly.description}
              </div>

              <div className="flex gap-2">
                <HudButton
                  variant="outline"
                  size="sm"
                  className="flex-1"
                  corners="all"
                >
                  View
                </HudButton>
                <HudButton
                  variant="ghost"
                  size="sm"
                  className="px-3"
                  corners="all"
                >
                  Actions
                  <ChevronDown className="ml-1 h-3 w-3" />
                </HudButton>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
