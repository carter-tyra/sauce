"use client"

import * as React from "react"
import {
  AlertTriangle,
  Camera,
  Droplets,
  Lightbulb,
  Lock,
  Power,
  Thermometer,
  Wifi,
  Wind,
  Zap,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { HudBadge } from "@/registry/sauce/ui/hud-badge"
import { HudButton } from "@/registry/sauce/ui/hud-button"
import { HudContainer } from "@/registry/sauce/ui/hud-container"
import { HudGauge } from "@/registry/sauce/ui/hud-gauge"
import { HudLineChart } from "@/registry/sauce/ui/hud-line-chart"

export interface HudIotDashboardProps
  extends React.HTMLAttributes<HTMLDivElement> {
  title?: string
}

export function HudIotDashboard({
  className,
  title = "IOT CONTROL CENTER",
  ...props
}: HudIotDashboardProps) {
  const [temperature, setTemperature] = React.useState(22.5)
  const [humidity, setHumidity] = React.useState(45)
  const [tempHistory, setTempHistory] = React.useState<number[]>([])

  React.useEffect(() => {
    const interval = setInterval(() => {
      setTemperature((prev) =>
        Math.max(18, Math.min(28, prev + (Math.random() - 0.5) * 0.5))
      )
      setHumidity((prev) =>
        Math.max(30, Math.min(70, prev + (Math.random() - 0.5) * 2))
      )
      setTempHistory((prev) => [...prev.slice(-29), temperature])
    }, 2000)

    return () => clearInterval(interval)
  }, [temperature])

  const devices = [
    {
      id: "DEV001",
      name: "Living Room Lights",
      type: "light",
      status: "online",
      state: "on",
      value: "75%",
      power: 12,
      icon: Lightbulb,
    },
    {
      id: "DEV002",
      name: "Smart Thermostat",
      type: "thermostat",
      status: "online",
      state: "on",
      value: `${temperature.toFixed(1)}°C`,
      power: 5,
      icon: Thermometer,
    },
    {
      id: "DEV003",
      name: "Front Door Lock",
      type: "lock",
      status: "online",
      state: "locked",
      value: "Secured",
      power: 2,
      icon: Lock,
    },
    {
      id: "DEV004",
      name: "Security Camera",
      type: "camera",
      status: "online",
      state: "recording",
      value: "1080p",
      power: 8,
      icon: Camera,
    },
    {
      id: "DEV005",
      name: "Air Quality Monitor",
      type: "sensor",
      status: "online",
      state: "monitoring",
      value: "Good",
      power: 3,
      icon: Wind,
    },
    {
      id: "DEV006",
      name: "Smart Plug",
      type: "outlet",
      status: "offline",
      state: "off",
      value: "0W",
      power: 0,
      icon: Zap,
    },
  ]

  const rooms = [
    { name: "Living Room", devices: 8, temp: 22.5, active: 6, power: 45 },
    { name: "Bedroom", devices: 5, temp: 21.0, active: 3, power: 18 },
    { name: "Kitchen", devices: 6, temp: 23.5, active: 4, power: 62 },
    { name: "Office", devices: 4, temp: 22.0, active: 4, power: 34 },
  ]

  const alerts = [
    {
      device: "Front Door Lock",
      message: "Battery low (15%)",
      severity: "warning",
      time: "5 min ago",
    },
    {
      device: "Smart Plug",
      message: "Device offline - no response",
      severity: "critical",
      time: "15 min ago",
    },
  ]

  const chartData = tempHistory.map((temp, i) => ({
    time: `${i}`,
    temperature: temp,
    humidity: humidity + (Math.random() - 0.5) * 5,
  }))

  return (
    <div
      className={cn("bg-background min-h-screen p-8 font-mono", className)}
      {...props}
    >
      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-foreground text-3xl font-bold tracking-wider uppercase">
            {title}
          </h1>
          <p className="text-foreground/60 text-xs tracking-wider uppercase">
            Smart home device management
          </p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Wifi className="h-4 w-4 text-green-500" />
            <span className="text-foreground/80 text-xs">
              All Systems Connected
            </span>
          </div>
          <HudBadge variant="outline">24 Devices</HudBadge>
        </div>
      </div>

      {/* Environmental Metrics */}
      <div className="mb-8 grid gap-6 md:grid-cols-4">
        <HudContainer variant="panel" className="p-6">
          <div className="mb-4 flex items-center justify-between">
            <Thermometer className="text-foreground/60 h-8 w-8" />
            <HudBadge variant="outline">Live</HudBadge>
          </div>
          <div className="text-foreground/60 mb-1 text-xs tracking-wider uppercase">
            Temperature
          </div>
          <div className="text-foreground text-3xl font-bold">
            {temperature.toFixed(1)}°C
          </div>
          <div className="text-foreground/60 mt-2 text-xs">Target: 22.0°C</div>
        </HudContainer>

        <HudContainer variant="panel" className="p-6">
          <div className="mb-4 flex items-center justify-between">
            <Droplets className="text-foreground/60 h-8 w-8" />
            <HudBadge variant="success">Optimal</HudBadge>
          </div>
          <div className="text-foreground/60 mb-1 text-xs tracking-wider uppercase">
            Humidity
          </div>
          <div className="text-foreground text-3xl font-bold">{humidity}%</div>
          <div className="text-foreground/60 mt-2 text-xs">Range: 40-60%</div>
        </HudContainer>

        <HudContainer variant="panel" className="p-6">
          <div className="mb-4 flex items-center justify-between">
            <Wind className="text-foreground/60 h-8 w-8" />
            <HudBadge variant="success">Good</HudBadge>
          </div>
          <div className="text-foreground/60 mb-1 text-xs tracking-wider uppercase">
            Air Quality
          </div>
          <div className="text-foreground text-3xl font-bold">92</div>
          <div className="text-foreground/60 mt-2 text-xs">AQI Score</div>
        </HudContainer>

        <HudContainer variant="panel" className="p-6">
          <div className="mb-4 flex items-center justify-between">
            <Zap className="text-foreground/60 h-8 w-8" />
            <HudBadge variant="warning">High</HudBadge>
          </div>
          <div className="text-foreground/60 mb-1 text-xs tracking-wider uppercase">
            Power Usage
          </div>
          <div className="text-foreground text-3xl font-bold">159W</div>
          <div className="text-foreground/60 mt-2 text-xs">Est. $42/month</div>
        </HudContainer>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Device Grid */}
        <div className="space-y-6 lg:col-span-2">
          <HudContainer variant="notched" className="p-6">
            <h3 className="text-foreground mb-6 text-sm font-bold tracking-wider uppercase">
              Connected Devices
            </h3>
            <div className="grid gap-4 md:grid-cols-2">
              {devices.map((device) => (
                <div
                  key={device.id}
                  className="border-foreground/20 bg-foreground/5 hover:border-foreground/40 border p-4 transition-colors"
                >
                  <div className="mb-3 flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="border-foreground/20 rounded-full border p-2">
                        <device.icon className="text-foreground/80 h-5 w-5" />
                      </div>
                      <div>
                        <div className="text-foreground text-sm font-bold">
                          {device.name}
                        </div>
                        <div className="text-foreground/60 text-[10px] uppercase">
                          {device.id}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div
                        className={cn(
                          "h-2 w-2 rounded-full",
                          device.status === "online" &&
                            "animate-pulse bg-green-500",
                          device.status === "offline" && "bg-red-500"
                        )}
                      />
                      <HudBadge
                        variant={
                          device.status === "online" ? "success" : "destructive"
                        }
                        className="text-[9px]"
                      >
                        {device.status}
                      </HudBadge>
                    </div>
                  </div>

                  <div className="mb-3 flex items-center justify-between">
                    <div className="text-foreground/60 text-xs">Status:</div>
                    <div className="text-foreground text-sm font-bold">
                      {device.value}
                    </div>
                  </div>

                  <div className="mb-3 flex items-center justify-between">
                    <div className="text-foreground/60 text-xs">Power:</div>
                    <div className="text-foreground text-sm">
                      {device.power}W
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <HudButton variant="outline" size="sm" className="flex-1">
                      <Power className="mr-1 h-3 w-3" />
                      Toggle
                    </HudButton>
                    <HudButton variant="ghost" size="sm">
                      Settings
                    </HudButton>
                  </div>
                </div>
              ))}
            </div>
          </HudContainer>

          {/* Temperature Chart */}
          <HudContainer variant="panel" className="p-6">
            <h3 className="text-foreground mb-6 text-sm font-bold tracking-wider uppercase">
              Environmental Trends
            </h3>
            <HudLineChart
              data={chartData}
              series={[
                {
                  key: "temperature",
                  name: "Temperature",
                  color: "currentColor",
                },
                { key: "humidity", name: "Humidity", color: "currentColor" },
              ]}
              xAxisKey="time"
              height={200}
              showGrid={true}
              showAxes={false}
              animated={false}
            />
          </HudContainer>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Rooms */}
          <HudContainer variant="angular" className="p-6">
            <h3 className="text-foreground mb-6 text-sm font-bold tracking-wider uppercase">
              Rooms
            </h3>
            <div className="space-y-4">
              {rooms.map((room) => (
                <button
                  key={room.name}
                  className="border-foreground/10 bg-background hover:border-foreground/30 hover:bg-foreground/5 w-full border p-3 text-left transition-colors"
                >
                  <div className="mb-2 flex items-center justify-between">
                    <div className="text-foreground text-sm font-bold">
                      {room.name}
                    </div>
                    <HudBadge variant="outline" className="text-[9px]">
                      {room.active}/{room.devices}
                    </HudBadge>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <span className="text-foreground/60">Temp:</span>{" "}
                      <span className="text-foreground">{room.temp}°C</span>
                    </div>
                    <div>
                      <span className="text-foreground/60">Power:</span>{" "}
                      <span className="text-foreground">{room.power}W</span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </HudContainer>

          {/* Alerts */}
          <HudContainer variant="panel" className="p-6">
            <h3 className="text-foreground mb-6 text-sm font-bold tracking-wider uppercase">
              Active Alerts
            </h3>
            <div className="space-y-4">
              {alerts.map((alert, i) => (
                <div
                  key={i}
                  className={cn(
                    "border-l-2 p-3",
                    alert.severity === "warning" &&
                      "border-yellow-500 bg-yellow-500/5",
                    alert.severity === "critical" &&
                      "border-red-500 bg-red-500/5"
                  )}
                >
                  <div className="mb-2 flex items-start gap-2">
                    <AlertTriangle
                      className={cn(
                        "mt-0.5 h-4 w-4",
                        alert.severity === "warning" && "text-yellow-500",
                        alert.severity === "critical" && "text-red-500"
                      )}
                    />
                    <div className="flex-1">
                      <div className="text-foreground text-xs font-bold">
                        {alert.device}
                      </div>
                      <div className="text-foreground/80 mt-1 text-xs">
                        {alert.message}
                      </div>
                    </div>
                  </div>
                  <div className="text-foreground/60 text-[10px]">
                    {alert.time}
                  </div>
                </div>
              ))}
            </div>
          </HudContainer>

          {/* Quick Actions */}
          <HudContainer variant="window" className="p-6">
            <h3 className="text-foreground mb-6 text-sm font-bold tracking-wider uppercase">
              Scenes
            </h3>
            <div className="space-y-2">
              <HudButton
                variant="outline"
                className="w-full justify-start"
                corners="all"
              >
                <Lightbulb className="mr-2 h-4 w-4" />
                Good Morning
              </HudButton>
              <HudButton
                variant="outline"
                className="w-full justify-start"
                corners="all"
              >
                <Power className="mr-2 h-4 w-4" />
                Leave Home
              </HudButton>
              <HudButton
                variant="outline"
                className="w-full justify-start"
                corners="all"
              >
                <Lock className="mr-2 h-4 w-4" />
                Good Night
              </HudButton>
            </div>
          </HudContainer>
        </div>
      </div>
    </div>
  )
}
