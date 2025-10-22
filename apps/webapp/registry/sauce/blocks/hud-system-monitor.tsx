"use client"

import * as React from "react"
import {
  Activity,
  AlertTriangle,
  Cpu,
  HardDrive,
  Server,
  Wifi,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { HudBadge } from "@/registry/sauce/ui/hud-badge"
import { HudContainer } from "@/registry/sauce/ui/hud-container"
import { HudLineChart } from "@/registry/sauce/ui/hud-line-chart"
import { HudStatsGrid } from "@/registry/sauce/ui/hud-stats-grid"

export interface HudSystemMonitorProps
  extends React.HTMLAttributes<HTMLDivElement> {
  title?: string
}

export function HudSystemMonitor({
  className,
  title = "SYSTEM MONITOR",
  ...props
}: HudSystemMonitorProps) {
  const [cpuData, setCpuData] = React.useState<number[]>([])
  const [memoryData, setMemoryData] = React.useState<number[]>([])
  const [networkData, setNetworkData] = React.useState<number[]>([])

  React.useEffect(() => {
    const interval = setInterval(() => {
      setCpuData((prev) => [...prev.slice(-29), 30 + Math.random() * 40])
      setMemoryData((prev) => [...prev.slice(-29), 50 + Math.random() * 30])
      setNetworkData((prev) => [...prev.slice(-29), 20 + Math.random() * 60])
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  const stats = [
    {
      label: "CPU Usage",
      value: `${Math.round(cpuData[cpuData.length - 1] || 0)}%`,
      change: { value: 2.4, trend: "up" as const },
      icon: <Cpu className="h-5 w-5" />,
      description: "8 Cores Active",
    },
    {
      label: "Memory",
      value: "12.4 GB",
      change: { value: 5.1, trend: "up" as const },
      icon: <HardDrive className="h-5 w-5" />,
      description: "of 32 GB",
    },
    {
      label: "Network I/O",
      value: "842 MB/s",
      change: { value: 0, trend: "neutral" as const },
      icon: <Wifi className="h-5 w-5" />,
      description: "Bandwidth",
    },
    {
      label: "Active Processes",
      value: "342",
      change: { value: 12, trend: "down" as const },
      icon: <Activity className="h-5 w-5" />,
      description: "Running",
    },
  ]

  const servers = [
    {
      name: "prod-api-01",
      status: "online",
      cpu: 34,
      memory: 67,
      uptime: "45d 12h",
    },
    {
      name: "prod-api-02",
      status: "online",
      cpu: 28,
      memory: 54,
      uptime: "45d 12h",
    },
    {
      name: "prod-db-01",
      status: "warning",
      cpu: 78,
      memory: 89,
      uptime: "23d 8h",
    },
    {
      name: "prod-cache-01",
      status: "online",
      cpu: 12,
      memory: 34,
      uptime: "67d 4h",
    },
    {
      name: "stage-api-01",
      status: "offline",
      cpu: 0,
      memory: 0,
      uptime: "0h",
    },
  ]

  const chartData = cpuData.map((cpu, i) => ({
    time: `${i}s`,
    cpu,
    memory: memoryData[i] || 0,
    network: networkData[i] || 0,
  }))

  return (
    <div
      className={cn("bg-background min-h-screen p-8 font-mono", className)}
      {...props}
    >
      {/* Header */}
      <div className="mb-8">
        <div className="mb-2 flex items-center justify-between">
          <div>
            <h1 className="text-foreground text-3xl font-bold tracking-wider uppercase">
              {title}
            </h1>
            <p className="text-foreground/60 text-xs tracking-wider uppercase">
              Real-time infrastructure monitoring
            </p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
              <span className="text-foreground/80 text-xs">LIVE</span>
            </div>
            <div className="text-foreground/60 text-xs">
              Last updated: {new Date().toLocaleTimeString()}
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="mb-8">
        <HudStatsGrid stats={stats} columns={4} />
      </div>

      {/* Charts Section */}
      <div className="mb-8 grid gap-6 lg:grid-cols-2">
        <HudContainer variant="panel" className="p-6">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-foreground text-sm font-bold tracking-wider uppercase">
              CPU Usage
            </h3>
            <HudBadge variant="outline">Real-time</HudBadge>
          </div>
          <HudLineChart
            data={chartData}
            series={[{ key: "cpu", name: "CPU", color: "currentColor" }]}
            xAxisKey="time"
            height={200}
            showGrid={true}
            showAxes={true}
            animated={false}
          />
        </HudContainer>

        <HudContainer variant="panel" className="p-6">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-foreground text-sm font-bold tracking-wider uppercase">
              Memory & Network
            </h3>
            <HudBadge variant="outline">Real-time</HudBadge>
          </div>
          <HudLineChart
            data={chartData}
            series={[
              { key: "memory", name: "Memory", color: "currentColor" },
              { key: "network", name: "Network", color: "currentColor" },
            ]}
            xAxisKey="time"
            height={200}
            showGrid={true}
            showAxes={true}
            animated={false}
          />
        </HudContainer>
      </div>

      {/* Server Status Table */}
      <HudContainer variant="notched" className="p-6">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-foreground text-sm font-bold tracking-wider uppercase">
            Server Status
          </h3>
          <div className="flex items-center gap-2">
            <HudBadge variant="success">4 Online</HudBadge>
            <HudBadge variant="warning">1 Warning</HudBadge>
            <HudBadge variant="destructive">1 Offline</HudBadge>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-foreground/20 border-b">
                <th className="text-foreground/80 pb-3 text-left text-xs font-bold tracking-wider uppercase">
                  Server
                </th>
                <th className="text-foreground/80 pb-3 text-left text-xs font-bold tracking-wider uppercase">
                  Status
                </th>
                <th className="text-foreground/80 pb-3 text-left text-xs font-bold tracking-wider uppercase">
                  CPU
                </th>
                <th className="text-foreground/80 pb-3 text-left text-xs font-bold tracking-wider uppercase">
                  Memory
                </th>
                <th className="text-foreground/80 pb-3 text-left text-xs font-bold tracking-wider uppercase">
                  Uptime
                </th>
                <th className="text-foreground/80 pb-3 text-right text-xs font-bold tracking-wider uppercase">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {servers.map((server, i) => (
                <tr
                  key={i}
                  className="border-foreground/10 hover:bg-foreground/5 border-b transition-colors"
                >
                  <td className="py-4">
                    <div className="flex items-center gap-2">
                      <Server className="text-foreground/60 h-4 w-4" />
                      <span className="text-foreground font-mono text-sm">
                        {server.name}
                      </span>
                    </div>
                  </td>
                  <td className="py-4">
                    <HudBadge
                      variant={
                        server.status === "online"
                          ? "success"
                          : server.status === "warning"
                            ? "warning"
                            : "destructive"
                      }
                    >
                      {server.status}
                    </HudBadge>
                  </td>
                  <td className="py-4">
                    <div className="flex items-center gap-2">
                      <div className="bg-foreground/10 h-1 w-20">
                        <div
                          className={cn(
                            "h-full transition-all",
                            server.cpu > 70 ? "bg-red-500" : "bg-foreground/60"
                          )}
                          style={{ width: `${server.cpu}%` }}
                        />
                      </div>
                      <span className="text-foreground/80 text-xs">
                        {server.cpu}%
                      </span>
                    </div>
                  </td>
                  <td className="py-4">
                    <div className="flex items-center gap-2">
                      <div className="bg-foreground/10 h-1 w-20">
                        <div
                          className={cn(
                            "h-full transition-all",
                            server.memory > 80
                              ? "bg-red-500"
                              : "bg-foreground/60"
                          )}
                          style={{ width: `${server.memory}%` }}
                        />
                      </div>
                      <span className="text-foreground/80 text-xs">
                        {server.memory}%
                      </span>
                    </div>
                  </td>
                  <td className="text-foreground/80 py-4 text-sm">
                    {server.uptime}
                  </td>
                  <td className="py-4 text-right">
                    <button className="text-foreground/60 hover:text-foreground text-xs transition-colors">
                      VIEW DETAILS →
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </HudContainer>

      {/* Alerts Section */}
      <div className="mt-8">
        <HudContainer
          variant="angular"
          className="border-l-4 border-l-yellow-500 p-6"
        >
          <div className="flex items-start gap-4">
            <AlertTriangle className="h-6 w-6 text-yellow-500" />
            <div className="flex-1">
              <h4 className="text-foreground mb-1 text-sm font-bold tracking-wider uppercase">
                Warning Alert
              </h4>
              <p className="text-foreground/80 text-xs">
                Server <span className="font-bold">prod-db-01</span> is
                experiencing high memory usage (89%). Consider scaling resources
                or optimizing queries.
              </p>
              <p className="text-foreground/60 mt-2 text-[10px]">
                Detected: {new Date().toLocaleString()}
              </p>
            </div>
            <button className="text-foreground/60 hover:text-foreground text-xs transition-colors">
              DISMISS
            </button>
          </div>
        </HudContainer>
      </div>
    </div>
  )
}
