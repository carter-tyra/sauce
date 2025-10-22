"use client"

import { AlertTriangle, Mail, Package, Shield, Zap } from "lucide-react"

import {
  HudNotificationCenter,
  type HudNotificationCenterItem,
} from "@/registry/sauce/ui/hud-notification-center"

export default function NotificationCenterDemo() {
  const notifications: HudNotificationCenterItem[] = [
    {
      id: "1",
      title: "System Update Available",
      description: "A new version 2.4.1 is ready to install",
      variant: "info",
      timestamp: new Date(Date.now() - 5 * 60 * 1000),
      unread: true,
      pinned: true,
      icon: <Package className="h-4 w-4" />,
      tags: [{ label: "System", variant: "hud" }],
    },
    {
      id: "2",
      title: "Security Alert",
      description: "Unusual login attempt detected from new location",
      variant: "warning",
      timestamp: new Date(Date.now() - 15 * 60 * 1000),
      unread: true,
      icon: <Shield className="h-4 w-4" />,
      tags: [
        { label: "Security", variant: "warning" },
        { label: "High Priority", variant: "destructive" },
      ],
    },
    {
      id: "3",
      title: "Deployment Successful",
      description: "Production deployment completed successfully",
      variant: "success",
      timestamp: new Date(Date.now() - 30 * 60 * 1000),
      unread: true,
      icon: <Zap className="h-4 w-4" />,
      tags: [{ label: "Deployment", variant: "success" }],
    },
    {
      id: "4",
      title: "New Message Received",
      description: "You have a new message from the support team",
      variant: "default",
      timestamp: new Date(Date.now() - 60 * 60 * 1000),
      unread: false,
      icon: <Mail className="h-4 w-4" />,
      tags: [{ label: "Messages", variant: "outline" }],
    },
    {
      id: "5",
      title: "Build Failed",
      description: "Latest build failed due to test errors",
      variant: "error",
      timestamp: new Date(Date.now() - 120 * 60 * 1000),
      unread: false,
      icon: <Package className="h-4 w-4" />,
      tags: [
        { label: "Build", variant: "secondary" },
        { label: "CI/CD", variant: "outline" },
      ],
    },
    {
      id: "6",
      title: "API Rate Limit Warning",
      description: "You are approaching your API rate limit",
      variant: "warning",
      timestamp: new Date(Date.now() - 180 * 60 * 1000),
      unread: false,
      icon: <AlertTriangle className="h-4 w-4" />,
      tags: [{ label: "API", variant: "warning" }],
    },
    {
      id: "7",
      title: "Database Backup Complete",
      description: "Scheduled backup completed at 2:00 AM",
      variant: "success",
      timestamp: new Date(Date.now() - 240 * 60 * 1000),
      unread: false,
      tags: [{ label: "Database", variant: "success" }],
    },
  ]

  return (
    <HudNotificationCenter
      title="NOTIFICATION CENTER"
      description="Stay updated with system events"
      notifications={notifications}
      onItemClick={(notification) => {
        console.log("Clicked:", notification.title)
      }}
      onDismiss={(id) => {
        console.log("Dismissed:", id)
      }}
      maxHeight={600}
      className="w-full max-w-2xl"
    />
  )
}
