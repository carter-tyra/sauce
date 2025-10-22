"use client"

import * as React from "react"
import {
  DollarSign,
  Eye,
  ShoppingCart,
  TrendingDown,
  TrendingUp,
  Users,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { HudBadge } from "@/registry/sauce/ui/hud-badge"
import { HudBarChart } from "@/registry/sauce/ui/hud-bar-chart"
import { HudContainer } from "@/registry/sauce/ui/hud-container"
import { HudDonutChart } from "@/registry/sauce/ui/hud-donut-chart"
import { HudLineChart } from "@/registry/sauce/ui/hud-line-chart"
import { HudStatsGrid } from "@/registry/sauce/ui/hud-stats-grid"

import { HudSelect, HudSelectContent, HudSelectItem } from "../../ui/hud-select"

export default function Page() {
  const stats = [
    {
      label: "Total Revenue",
      value: "$284,532",
      change: { value: 12.5, trend: "up" as const },
      icon: <DollarSign className="h-5 w-5" />,
      description: "Last 30 days",
    },
    {
      label: "Active Users",
      value: "12,847",
      change: { value: 8.3, trend: "up" as const },
      icon: <Users className="h-5 w-5" />,
      description: "Monthly active",
    },
    {
      label: "Total Orders",
      value: "3,842",
      change: { value: 2.1, trend: "down" as const },
      icon: <ShoppingCart className="h-5 w-5" />,
      description: "This month",
    },
    {
      label: "Page Views",
      value: "892,341",
      change: { value: 15.7, trend: "up" as const },
      icon: <Eye className="h-5 w-5" />,
      description: "Total views",
    },
  ]

  const revenueData = [
    { month: "Jan", revenue: 45000, orders: 320, users: 4200 },
    { month: "Feb", revenue: 52000, orders: 385, users: 4800 },
    { month: "Mar", revenue: 48000, orders: 342, users: 4600 },
    { month: "Apr", revenue: 61000, orders: 425, users: 5400 },
    { month: "May", revenue: 58000, orders: 398, users: 5100 },
    { month: "Jun", revenue: 72000, orders: 485, users: 6200 },
  ]

  const topProducts = [
    { name: "Premium Plan", sales: 1243, revenue: 37290, growth: 12.5 },
    { name: "Pro Package", sales: 892, revenue: 26760, growth: 8.3 },
    { name: "Starter Kit", sales: 1567, revenue: 23505, growth: -2.1 },
    { name: "Enterprise", sales: 234, revenue: 46800, growth: 22.4 },
    { name: "Add-on Services", sales: 567, revenue: 11340, growth: 5.7 },
  ]

  const trafficSources = [
    { name: "Direct", value: 35, color: "currentColor" },
    { name: "Organic Search", value: 28, color: "currentColor" },
    { name: "Social Media", value: 18, color: "currentColor" },
    { name: "Referral", value: 12, color: "currentColor" },
    { name: "Email", value: 7, color: "currentColor" },
  ]

  const conversionFunnel = [
    { stage: "Visitors", count: 45230, percentage: 100 },
    { stage: "Sign Ups", count: 12847, percentage: 28.4 },
    { stage: "Trials", count: 5621, percentage: 43.7 },
    { stage: "Paid", count: 3842, percentage: 68.4 },
    { stage: "Active", count: 3234, percentage: 84.2 },
  ]

  return (
    <div className="min-h-screen p-8 font-mono">
      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-foreground text-3xl font-bold tracking-wider uppercase">
            ANALYTICS DASHBOARD
          </h1>
          <p className="text-foreground-secondary text-xs tracking-wider uppercase">
            Business intelligence & insights
          </p>
        </div>
        <div className="flex items-center gap-4">
          <HudSelect
            value="Last 7 days"
            onValueChange={(value) => console.log(value)}
          >
            <HudSelectContent className="border-border text-foreground-secondary border bg-black/95">
              <HudSelectItem
                value="Last 7 days"
                className="text-foreground-secondary text-xs"
              >
                Last 7 days
              </HudSelectItem>
              <HudSelectItem
                value="Last 30 days"
                className="text-foreground-secondary text-xs"
              >
                Last 30 days
              </HudSelectItem>
              <HudSelectItem
                value="Last 90 days"
                className="text-foreground-secondary text-xs"
              >
                Last 90 days
              </HudSelectItem>
              <HudSelectItem
                value="Last 12 months"
                className="text-foreground-secondary text-xs"
              >
                Last 12 months
              </HudSelectItem>
            </HudSelectContent>
          </HudSelect>
          <HudBadge
            variant="outline"
            className="text-foreground-secondary text-xs"
          >
            Live Data
          </HudBadge>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="mb-8">
        <HudStatsGrid stats={stats} columns={4} />
      </div>

      {/* Revenue & Orders Chart */}
      <div className="mb-8 grid gap-6 lg:grid-cols-3">
        <HudContainer variant="panel" className="p-6 lg:col-span-2">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h3 className="text-foreground-secondary text-sm font-bold tracking-wider uppercase">
                Revenue & Orders Trend
              </h3>
              <p className="text-foreground-secondary text-xs">
                6-month overview
              </p>
            </div>
            <div className="flex gap-4 text-xs">
              <div className="flex items-center gap-2">
                <div className="bg-foreground h-2 w-2" />
                <span className="text-foreground-secondary">Revenue</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="bg-foreground/40 h-2 w-2" />
                <span className="text-foreground/80">Orders</span>
              </div>
            </div>
          </div>
          <HudLineChart
            data={revenueData}
            series={[
              { dataKey: "revenue", name: "Revenue", color: "currentColor" },
              { dataKey: "orders", name: "Orders", color: "currentColor" },
            ]}
            xAxisKey="month"
            height={280}
            showGrid={true}
            showAxes={true}
            glowEffect
          />
        </HudContainer>

        {/* Traffic Sources Donut */}
        <HudContainer variant="notched" className="p-6">
          <h3 className="text-foreground mb-6 text-sm font-bold tracking-wider uppercase">
            Traffic Sources
          </h3>
          <HudDonutChart
            data={trafficSources}
            size={200}
            innerRadius={60}
            outerRadius={90}
            showLegend={false}
            showTooltip
            animated
          />
          <div className="mt-6 space-y-2">
            {trafficSources.map((source) => (
              <div
                key={source.name}
                className="flex items-center justify-between text-xs"
              >
                <span className="text-foreground/80">{source.name}</span>
                <span className="text-foreground font-bold">
                  {source.value}%
                </span>
              </div>
            ))}
          </div>
        </HudContainer>
      </div>

      {/* Conversion Funnel & Top Products */}
      <div className="mb-8 grid gap-6 lg:grid-cols-2">
        {/* Conversion Funnel */}
        <HudContainer variant="angular" className="p-6">
          <h3 className="text-foreground mb-6 text-sm font-bold tracking-wider uppercase">
            Conversion Funnel
          </h3>
          <div className="space-y-4">
            {conversionFunnel.map((stage, i) => (
              <div key={stage.stage}>
                <div className="mb-1 flex items-center justify-between text-xs">
                  <span className="text-foreground/80">{stage.stage}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-foreground font-bold">
                      {stage.count.toLocaleString()}
                    </span>
                    <HudBadge variant="outline" className="text-[9px]">
                      {stage.percentage}%
                    </HudBadge>
                  </div>
                </div>
                <div className="border-foreground/20 bg-foreground/5 relative h-12 border">
                  <div
                    className="bg-foreground/40 h-full transition-all"
                    style={{ width: `${stage.percentage}%` }}
                  />
                  {i < conversionFunnel.length - 1 && (
                    <div className="absolute top-full right-0 flex w-full items-center justify-center py-1">
                      <TrendingDown className="text-foreground/40 h-3 w-3" />
                      <span className="text-foreground/60 ml-1 text-[9px]">
                        {(
                          ((conversionFunnel[i + 1].count - stage.count) /
                            stage.count) *
                          100
                        ).toFixed(1)}
                        % drop
                      </span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </HudContainer>

        {/* Top Products */}
        <HudContainer variant="panel" className="p-6">
          <h3 className="text-foreground mb-6 text-sm font-bold tracking-wider uppercase">
            Top Products
          </h3>
          <div className="space-y-4">
            {topProducts.map((product, i) => (
              <div
                key={product.name}
                className="border-foreground/10 border-b pb-4 last:border-0 last:pb-0"
              >
                <div className="mb-2 flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-foreground/40 text-xl font-bold">
                        #{i + 1}
                      </span>
                      <span className="text-foreground text-sm font-bold">
                        {product.name}
                      </span>
                    </div>
                    <div className="text-foreground/60 mt-1 text-xs">
                      {product.sales} sales
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-foreground text-sm font-bold">
                      ${product.revenue.toLocaleString()}
                    </div>
                    <div
                      className={cn(
                        "mt-1 flex items-center gap-1 text-xs",
                        product.growth > 0 ? "text-green-500" : "text-red-500"
                      )}
                    >
                      {product.growth > 0 ? (
                        <TrendingUp className="h-3 w-3" />
                      ) : (
                        <TrendingDown className="h-3 w-3" />
                      )}
                      {Math.abs(product.growth)}%
                    </div>
                  </div>
                </div>
                <div className="bg-foreground/10 h-1">
                  <div
                    className="bg-foreground/60 h-full transition-all"
                    style={{ width: `${(product.revenue / 50000) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </HudContainer>
      </div>

      {/* User Growth Bar Chart */}
      <HudContainer variant="accent" className="p-6">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h3 className="text-foreground text-sm font-bold tracking-wider uppercase">
              User Growth
            </h3>
            <p className="text-foreground/60 text-xs">
              Monthly active users trend
            </p>
          </div>
          <HudBadge variant="default">+8.3% from last period</HudBadge>
        </div>
        <HudBarChart
          data={revenueData}
          series={[{ dataKey: "users", name: "Users", color: "currentColor" }]}
          xAxisKey="month"
          height={250}
          showGrid={true}
          showAxes={true}
          barSize={40}
          animated
          glowEffect
        />
      </HudContainer>
    </div>
  )
}
