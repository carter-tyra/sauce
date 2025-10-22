"use client"

import {
  HudLogViewer,
  type HudLogEntry,
} from "@/registry/sauce/ui/hud-log-viewer"

export default function LogViewerDemo() {
  const logs: HudLogEntry[] = [
    {
      id: "1",
      timestamp: new Date(Date.now() - 5000),
      level: "info",
      source: "auth.service",
      message: "User authentication successful",
      context: "Login flow completed for user@example.com",
      tags: [{ label: "AUTH", variant: "hud" }],
    },
    {
      id: "2",
      timestamp: new Date(Date.now() - 10000),
      level: "warn",
      source: "database",
      message: "Connection pool near capacity",
      context: "Current: 45/50 connections",
      tags: [
        { label: "DATABASE", variant: "warning" },
        { label: "PERFORMANCE", variant: "outline" },
      ],
      data: {
        pool_size: 50,
        active_connections: 45,
        idle_connections: 5,
      },
    },
    {
      id: "3",
      timestamp: new Date(Date.now() - 15000),
      level: "error",
      source: "api.gateway",
      message: "Failed to fetch external API",
      context: "Timeout after 30 seconds",
      tags: [
        { label: "API", variant: "destructive" },
        { label: "EXTERNAL", variant: "secondary" },
      ],
      data: {
        endpoint: "https://api.example.com/data",
        status: "timeout",
        duration_ms: 30000,
      },
    },
    {
      id: "4",
      timestamp: new Date(Date.now() - 20000),
      level: "debug",
      source: "cache.service",
      message: "Cache miss for key",
      context: "Fetching from database instead",
      tags: [{ label: "CACHE", variant: "outline" }],
    },
    {
      id: "5",
      timestamp: new Date(Date.now() - 25000),
      level: "fatal",
      source: "app.server",
      message: "Critical system failure",
      context: "Server shutting down",
      tags: [
        { label: "CRITICAL", variant: "destructive" },
        { label: "SYSTEM", variant: "destructive" },
      ],
      data: {
        error: "OutOfMemoryError",
        heap_used: "98%",
        pid: 12345,
      },
    },
    {
      id: "6",
      timestamp: new Date(Date.now() - 30000),
      level: "info",
      source: "scheduler",
      message: "Cron job executed successfully",
      context: "Daily backup completed",
      tags: [{ label: "SCHEDULED", variant: "success" }],
    },
    {
      id: "7",
      timestamp: new Date(Date.now() - 35000),
      level: "trace",
      source: "middleware",
      message: "Request processed",
      context: "GET /api/users - 200 OK",
    },
  ]

  return (
    <HudLogViewer
      title="APPLICATION LOGS"
      description="Real-time system logs"
      entries={logs}
      defaultAutoScroll={false}
      searchPlaceholder="Filter logs..."
      height={500}
      className="w-full"
    />
  )
}
