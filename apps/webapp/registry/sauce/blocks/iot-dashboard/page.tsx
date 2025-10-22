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
import { HudLineChart } from "@/registry/sauce/ui/hud-line-chart"

import { HudCommandPanel } from "../../ui/hud-command-panel"

export default function Page() {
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
    <div className="bg-background min-h-screen p-8 font-mono">
      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-foreground text-3xl font-bold tracking-[-0.03em] uppercase">
            IOT CONTROL CENTER
          </h1>
          <p className="text-foreground-secondary text-xs tracking-[-0.03em] uppercase">
            Smart home device management
          </p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Wifi className="size-4 text-green-500" />
            <span className="text-foreground-secondary text-xs">
              All Systems Connected
            </span>
          </div>
          <HudBadge
            variant="dot"
            className="text-foreground-secondary border-border rounded-none border text-[9px]"
          >
            24 Devices
          </HudBadge>
        </div>
      </div>

      {/* Environmental Metrics */}
      <div className="mb-8 grid gap-6 md:grid-cols-4">
        <HudContainer variant="default" className="p-6">
          <div className="mb-4 flex items-center justify-between">
            <Thermometer className="text-foreground-secondary size-6" />
            <HudBadge
              variant="dot"
              className="text-foreground-secondary border-border rounded-none border text-[9px]"
            >
              Live
            </HudBadge>
          </div>
          <div className="text-foreground-secondary mb-1 text-xs tracking-[-0.03em] uppercase">
            Temperature
          </div>
          <div className="text-foreground text-3xl font-bold">
            {temperature.toFixed(1)}°C
          </div>
          <div className="text-foreground-secondary mt-2 text-xs">
            Target: 22.0°C
          </div>
        </HudContainer>

        <HudContainer variant="default" className="p-6">
          <div className="mb-4 flex items-center justify-between">
            <Droplets className="text-foreground-secondary size-6" />
            <HudBadge
              variant="dot"
              className="text-foreground-secondary border-border rounded-none border text-[9px]"
            >
              Optimal
            </HudBadge>
          </div>
          <div className="text-foreground-secondary mb-1 text-xs tracking-[-0.03em] uppercase">
            Humidity
          </div>
          <div className="text-foreground text-3xl font-bold">
            {humidity.toFixed(1)}%
          </div>
          <div className="text-foreground-secondary mt-2 text-xs">
            Range: 40-60%
          </div>
        </HudContainer>

        <HudContainer variant="default" className="p-6">
          <div className="mb-4 flex items-center justify-between">
            <Wind className="text-foreground-secondary size-6" />
            <HudBadge
              variant="dot"
              className="text-foreground-secondary border-border rounded-none border text-[9px]"
            >
              Good
            </HudBadge>
          </div>
          <div className="text-foreground-secondary mb-1 text-xs tracking-[-0.03em] uppercase">
            Air Quality
          </div>
          <div className="text-foreground text-3xl font-bold">92</div>
          <div className="text-foreground-secondary mt-2 text-xs">
            AQI Score
          </div>
        </HudContainer>

        <HudContainer variant="default" className="p-6">
          <div className="mb-4 flex items-center justify-between">
            <Zap className="text-foreground-secondary size-6" />
            <HudBadge
              variant="dot"
              className="text-foreground-secondary border-border rounded-none border text-[9px]"
            >
              High
            </HudBadge>
          </div>
          <div className="text-foreground-secondary mb-1 text-xs tracking-[-0.03em] uppercase">
            Power Usage
          </div>
          <div className="text-foreground text-3xl font-bold">159W</div>
          <div className="text-foreground-secondary mt-2 text-xs">
            Est. $42/month
          </div>
        </HudContainer>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Device Grid */}
        <div className="space-y-6 lg:col-span-2">
          <HudCommandPanel
            className="border-border border"
            title="Connected Devices"
            commands={[
              {
                id: "light",
                label: "Light",
                description: "Toggle light",
                icon: <Lightbulb className="size-4" />,
              },
              {
                id: "thermostat",
                label: "Thermostat",
                description: "Set temperature",
                icon: <Thermometer className="size-4" />,
              },
              {
                id: "lock",
                label: "Lock",
                description: "Lock the door",
                icon: <Lock className="size-4" />,
              },
              {
                id: "camera",
                label: "Camera",
                description: "View camera",
                icon: <Camera className="size-4" />,
              },
              {
                id: "air-quality",
                label: "Air Quality",
                description: "Check air quality",
                icon: <Wind className="size-4" />,
              },
            ]}
          >
            <div className="grid gap-4 p-6 md:grid-cols-2">
              {devices.map((device) => (
                <div
                  key={device.id}
                  className="border-border bg-foreground/5 hover:border-foreground/40 border p-4 transition-colors"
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
                          device.status === "online" ? "default" : "destructive"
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
                    <HudButton
                      variant="hologram"
                      size="sm"
                      className="border-border text-foreground-secondary flex-1 border bg-black/95 font-mono"
                    >
                      <Power className="text-foreground-secondary mr-1 size-3" />
                      Toggle
                    </HudButton>
                    <HudButton
                      variant="segmented"
                      size="sm"
                      className="border-border text-foreground-secondary border font-mono text-[10px]"
                    >
                      Settings
                    </HudButton>
                  </div>
                </div>
              ))}
            </div>
          </HudCommandPanel>

          {/* Temperature Chart */}
          <HudContainer variant="default" className="p-6">
            <h3 className="text-foreground mb-6 text-sm font-bold tracking-[-0.03em] uppercase">
              Environmental Trends
            </h3>
            <HudLineChart
              data={chartData}
              series={[
                {
                  dataKey: "temperature",
                  name: "Temperature",
                  color: "currentColor",
                },
                {
                  dataKey: "humidity",
                  name: "Humidity",
                  color: "currentColor",
                },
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
          <HudContainer variant="default" className="p-6">
            <h3 className="text-foreground mb-6 text-sm font-bold tracking-[-0.03em] uppercase">
              Rooms
            </h3>
            <div className="space-y-4">
              {rooms.map((room) => (
                <HudButton
                  key={room.name}
                  className="border-border bg-foreground/5 hover:border-foreground/40 hover:bg-foreground/5 w-full border p-3 text-left transition-colors"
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
                </HudButton>
              ))}
            </div>
          </HudContainer>

          {/* Alerts */}
          <HudContainer variant="default" className="p-6">
            <h3 className="text-foreground mb-6 text-sm font-bold tracking-[-0.03em] uppercase">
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
          <HudContainer variant="default" className="p-6">
            <h3 className="text-primary/90 mb-6 font-mono text-sm tracking-[-0.03em] uppercase">
              Scenes
            </h3>
            <div className="space-y-2">
              <HudButton
                variant="outline"
                className="border-border text-foreground-secondary w-full justify-start border font-mono"
                corners="all"
              >
                <Lightbulb className="text-foreground-secondary mr-2 size-4" />
                Good Morning
              </HudButton>
              <HudButton
                variant="outline"
                className="border-border text-foreground-secondary w-full justify-start border font-mono"
                corners="all"
              >
                <Power className="text-foreground-secondary mr-2 size-4" />
                Leave Home
              </HudButton>
              <HudButton
                variant="outline"
                className="border-border text-foreground-secondary w-full justify-start border font-mono"
                corners="all"
              >
                <Lock className="text-foreground-secondary mr-2 size-4" />
                Good Night
              </HudButton>
            </div>
          </HudContainer>
        </div>
      </div>
    </div>
  )
}
