"use client"

import * as React from "react"
import {
  Activity,
  Clock,
  Database,
  Mail,
  MoreVertical,
  Search,
  Settings,
  Shield,
  Users,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { HudBadge } from "@/registry/sauce/ui/hud-badge"
import { HudButton } from "@/registry/sauce/ui/hud-button"
import { HudContainer } from "@/registry/sauce/ui/hud-container"
import { HudInput } from "@/registry/sauce/ui/hud-input"

export default function Page() {
  const users = [
    {
      id: "USR001",
      name: "Sarah Chen",
      email: "sarah.chen@company.com",
      role: "Admin",
      status: "active",
      lastActive: "2 min ago",
      projects: 12,
    },
    {
      id: "USR002",
      name: "Marcus Johnson",
      email: "m.johnson@company.com",
      role: "Developer",
      status: "active",
      lastActive: "15 min ago",
      projects: 8,
    },
    {
      id: "USR003",
      name: "Elena Rodriguez",
      email: "elena.r@company.com",
      role: "Manager",
      status: "away",
      lastActive: "1 hour ago",
      projects: 15,
    },
    {
      id: "USR004",
      name: "James Wilson",
      email: "james.w@company.com",
      role: "Developer",
      status: "active",
      lastActive: "5 min ago",
      projects: 6,
    },
    {
      id: "USR005",
      name: "Olivia Martinez",
      email: "o.martinez@company.com",
      role: "Designer",
      status: "offline",
      lastActive: "2 days ago",
      projects: 4,
    },
  ]

  const recentActivity = [
    {
      user: "Sarah Chen",
      action: "Updated system settings",
      timestamp: "2 minutes ago",
      type: "settings",
    },
    {
      user: "Marcus Johnson",
      action: "Created new API endpoint",
      timestamp: "15 minutes ago",
      type: "development",
    },
    {
      user: "Elena Rodriguez",
      action: "Approved 3 user requests",
      timestamp: "1 hour ago",
      type: "approval",
    },
    {
      user: "System",
      action: "Database backup completed",
      timestamp: "2 hours ago",
      type: "system",
    },
    {
      user: "James Wilson",
      action: "Deployed to production",
      timestamp: "3 hours ago",
      type: "deployment",
    },
  ]

  const systemMetrics = [
    { label: "Total Users", value: "2,847", icon: Users, status: "normal" },
    {
      label: "Active Sessions",
      value: "342",
      icon: Activity,
      status: "normal",
    },
    {
      label: "Database Size",
      value: "45.2 GB",
      icon: Database,
      status: "warning",
    },
    { label: "Security Events", value: "12", icon: Shield, status: "critical" },
  ]

  return (
    <div className="min-h-screen bg-black/95 p-8 font-mono">
      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-foreground text-3xl font-bold tracking-wider uppercase">
            ADMIN CONTROL PANEL
          </h1>
          <p className="text-foreground-secondary text-xs tracking-wider uppercase">
            System management & user administration
          </p>
        </div>
        <div className="flex items-center gap-3">
          <HudButton
            variant="outline"
            size="sm"
            corners="all"
            className="text-foreground-secondary border-border border font-mono tracking-[-0.03em]"
          >
            <Settings className="mr-1 h-4 w-4" />
            Settings
          </HudButton>
          <HudButton
            variant="default"
            size="sm"
            className="text-foreground-secondary border-border border bg-black/95 font-mono tracking-[-0.03em]"
          >
            <Users className="mr-1 h-4 w-4" />
            Add User
          </HudButton>
        </div>
      </div>

      {/* System Metrics */}
      <div className="mb-8 grid gap-6 md:grid-cols-4">
        {systemMetrics.map((metric) => (
          <HudContainer
            key={metric.label}
            variant="panel"
            className="border-border border p-6"
          >
            <div className="flex items-start justify-between">
              <div>
                <div className="text-foreground-secondary mb-2 text-xs tracking-wider uppercase">
                  {metric.label}
                </div>
                <div className="text-foreground text-2xl font-bold">
                  {metric.value}
                </div>
              </div>
              <div
                className={cn(
                  "rounded-full border p-2",
                  metric.status === "normal" &&
                    "border-foreground/20 text-foreground/60",
                  metric.status === "warning" &&
                    "border-yellow-500/20 text-yellow-500",
                  metric.status === "critical" &&
                    "border-red-500/20 text-red-500"
                )}
              >
                <metric.icon className="h-5 w-5" />
              </div>
            </div>
          </HudContainer>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* User Management Table */}
        <div className="lg:col-span-2">
          <HudContainer variant="notched" className="p-6">
            <div className="mb-6 flex items-center justify-between">
              <h3 className="text-foreground text-sm font-bold tracking-wider uppercase">
                User Management
              </h3>
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Search className="text-foreground/40 absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search users..."
                    className="border-foreground/20 bg-background text-foreground focus:border-foreground/40 border py-2 pr-4 pl-10 text-xs outline-none"
                  />
                </div>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-foreground/20 border-b">
                    <th className="text-foreground/80 pb-3 text-left text-[10px] font-bold tracking-wider uppercase">
                      User ID
                    </th>
                    <th className="text-foreground/80 pb-3 text-left text-[10px] font-bold tracking-wider uppercase">
                      Name
                    </th>
                    <th className="text-foreground/80 pb-3 text-left text-[10px] font-bold tracking-wider uppercase">
                      Role
                    </th>
                    <th className="text-foreground/80 pb-3 text-left text-[10px] font-bold tracking-wider uppercase">
                      Status
                    </th>
                    <th className="text-foreground/80 pb-3 text-left text-[10px] font-bold tracking-wider uppercase">
                      Last Active
                    </th>
                    <th className="text-foreground/80 pb-3 text-right text-[10px] font-bold tracking-wider uppercase">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <tr
                      key={user.id}
                      className="border-foreground/10 hover:bg-foreground/5 border-b transition-colors"
                    >
                      <td className="py-4">
                        <span className="text-foreground/80 font-mono text-xs">
                          {user.id}
                        </span>
                      </td>
                      <td className="py-4">
                        <div>
                          <div className="text-foreground text-sm font-bold">
                            {user.name}
                          </div>
                          <div className="text-foreground/60 text-xs">
                            {user.email}
                          </div>
                        </div>
                      </td>
                      <td className="py-4">
                        <HudBadge
                          variant={
                            user.role === "Admin"
                              ? "default"
                              : user.role === "Manager"
                                ? "outline"
                                : "secondary"
                          }
                        >
                          {user.role}
                        </HudBadge>
                      </td>
                      <td className="py-4">
                        <div className="flex items-center gap-2">
                          <div
                            className={cn(
                              "h-2 w-2 rounded-full",
                              user.status === "active" && "bg-green-500",
                              user.status === "away" && "bg-yellow-500",
                              user.status === "offline" && "bg-foreground/20"
                            )}
                          />
                          <span className="text-foreground/80 text-xs capitalize">
                            {user.status}
                          </span>
                        </div>
                      </td>
                      <td className="py-4">
                        <div className="text-foreground/60 flex items-center gap-1 text-xs">
                          <Clock className="h-3 w-3" />
                          {user.lastActive}
                        </div>
                      </td>
                      <td className="py-4 text-right">
                        <button className="text-foreground/60 hover:text-foreground transition-colors">
                          <MoreVertical className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="border-foreground/20 mt-6 flex items-center justify-between border-t pt-4">
              <div className="text-foreground/60 text-xs">
                Showing <span className="text-foreground font-bold">5</span> of{" "}
                <span className="text-foreground font-bold">2,847</span> users
              </div>
              <div className="flex gap-2">
                <HudButton variant="outline" size="sm">
                  Previous
                </HudButton>
                <HudButton variant="outline" size="sm">
                  Next
                </HudButton>
              </div>
            </div>
          </HudContainer>
        </div>

        {/* Activity Feed */}
        <div className="space-y-6">
          <HudContainer variant="panel" className="p-6">
            <h3 className="text-foreground mb-6 text-sm font-bold tracking-wider uppercase">
              Recent Activity
            </h3>
            <div className="space-y-4">
              {recentActivity.map((activity, i) => (
                <div
                  key={i}
                  className="border-foreground/10 border-b pb-4 last:border-0 last:pb-0"
                >
                  <div className="mb-1 flex items-start justify-between">
                    <div className="flex-1">
                      <div className="text-foreground text-xs font-bold">
                        {activity.user}
                      </div>
                      <div className="text-foreground/80 mt-1 text-xs">
                        {activity.action}
                      </div>
                    </div>
                    <HudBadge
                      variant="outline"
                      className={cn(
                        "text-[9px]",
                        activity.type === "system" &&
                          "border-blue-500/20 text-blue-500",
                        activity.type === "deployment" &&
                          "border-green-500/20 text-green-500",
                        activity.type === "settings" &&
                          "border-yellow-500/20 text-yellow-500"
                      )}
                    >
                      {activity.type}
                    </HudBadge>
                  </div>
                  <div className="text-foreground/60 flex items-center gap-1 text-[10px]">
                    <Clock className="h-3 w-3" />
                    {activity.timestamp}
                  </div>
                </div>
              ))}
            </div>
          </HudContainer>

          {/* Quick Actions */}
          <HudContainer variant="angular" className="p-6">
            <h3 className="text-foreground mb-6 text-sm font-bold tracking-wider uppercase">
              Quick Actions
            </h3>
            <div className="space-y-3">
              <HudButton
                variant="outline"
                className="w-full justify-start"
                corners="all"
              >
                <Users className="mr-2 h-4 w-4" />
                Manage Roles
              </HudButton>
              <HudButton
                variant="outline"
                className="w-full justify-start"
                corners="all"
              >
                <Database className="mr-2 h-4 w-4" />
                Backup Database
              </HudButton>
              <HudButton
                variant="outline"
                className="w-full justify-start"
                corners="all"
              >
                <Shield className="mr-2 h-4 w-4" />
                Security Audit
              </HudButton>
              <HudButton
                variant="outline"
                className="w-full justify-start"
                corners="all"
              >
                <Mail className="mr-2 h-4 w-4" />
                Send Notifications
              </HudButton>
              <HudButton
                variant="outline"
                className="w-full justify-start"
                corners="all"
              >
                <Activity className="mr-2 h-4 w-4" />
                View Logs
              </HudButton>
            </div>
          </HudContainer>
        </div>
      </div>
    </div>
  )
}
