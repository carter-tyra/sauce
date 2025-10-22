"use client"

import * as React from "react"
import {
  BarChart3,
  Bell,
  Calendar,
  ChevronDown,
  DollarSign,
  Download,
  FileText,
  Home,
  LogOut,
  Mail,
  MoreHorizontal,
  Search,
  Settings,
  Share2,
  Users,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { HudBarChart } from "@/registry/sauce/ui/hud-bar-chart"
import { HudDonutChart } from "@/registry/sauce/ui/hud-donut-chart"
import { HudHeatmap } from "@/registry/sauce/ui/hud-heatmap"
import { HudLineChart } from "@/registry/sauce/ui/hud-line-chart"
import { HudProductGrid } from "@/registry/sauce/ui/hud-product-grid"
import { HudStatCard } from "@/registry/sauce/ui/hud-stat-card"

import { HudButton } from "../../ui/hud-button"
import { HudContainer } from "../../ui/hud-container"
import { HudInput } from "../../ui/hud-input"
import { HudSelect, HudSelectContent, HudSelectItem } from "../../ui/hud-select"

export default function Page() {
  const [activeNav, setActiveNav] = React.useState("home")

  // Sample data
  const salesData = [
    { category: "Feb", income: 320, outcome: 180 },
    { category: "Mar", income: 280, outcome: 150 },
    { category: "Apr", income: 420, outcome: 200 },
    { category: "May", income: 380, outcome: 190 },
    { category: "Jun", income: 450, outcome: 220 },
    { category: "Jul", income: 400, outcome: 210 },
    { category: "Aug", income: 480, outcome: 240 },
    { category: "Sep", income: 520, outcome: 260 },
    { category: "Oct", income: 490, outcome: 250 },
    { category: "Nov", income: 540, outcome: 270 },
  ]

  const revenueData = [
    { category: "Jan", value: 120000 },
    { category: "Feb", value: 125000 },
    { category: "Mar", value: 118000 },
    { category: "Apr", value: 130000 },
    { category: "May", value: 135000 },
    { category: "Jun", value: 137425 },
  ]

  const itemsSoldData = [
    { category: "Jan", value: 1500 },
    { category: "Feb", value: 1600 },
    { category: "Mar", value: 1450 },
    { category: "Apr", value: 1700 },
    { category: "May", value: 1750 },
    { category: "Jun", value: 1823 },
  ]

  const products = [
    {
      id: "1",
      name: "iPhone 16 Pro Max 256GB",
      image:
        "https://images.unsplash.com/photo-1592286927505-2fd0d113e4e7?w=200&h=200&fit=crop",
      sales: 1266,
      badge: "hot" as const,
    },
    {
      id: "2",
      name: "Sony WH-1000XM5",
      image:
        "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=200&h=200&fit=crop",
      sales: 482,
    },
    {
      id: "3",
      name: "Nike Dunk Low",
      image:
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200&h=200&fit=crop",
      sales: 388,
    },
    {
      id: "4",
      name: "Air Max Terracape",
      image:
        "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=200&h=200&fit=crop",
      sales: 558,
    },
    {
      id: "5",
      name: "Apple Watch Series 10",
      image:
        "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=200&h=200&fit=crop",
      sales: 956,
    },
  ]

  const categoryData = [
    { name: "Electronics", value: 2284, color: "#ff9f43" },
    {
      name: "Fashion",
      value: 1284,
      color: "#d4a574",
      pattern: "striped" as const,
    },
    { name: "Home", value: 1000, color: "#8b7355" },
  ]

  const ordersHeatmapData = [
    [12, 45, 67, 89, 56, 34, 23],
    [23, 56, 78, 90, 67, 45, 34],
    [34, 67, 86, 95, 78, 56, 45],
    [45, 78, 90, 98, 86, 67, 56],
    [56, 86, 95, 86, 90, 78, 67],
    [67, 90, 98, 78, 95, 86, 78],
  ]

  const trafficData = [
    { category: "Mon", purchases: 3200, visitors: 8500 },
    { category: "Tue", purchases: 4100, visitors: 10200 },
    { category: "Wed", purchases: 3800, visitors: 9800 },
    { category: "Thu", purchases: 4346, visitors: 13846 },
    { category: "Fri", purchases: 3900, visitors: 11200 },
    { category: "Sat", purchases: 3400, visitors: 9600 },
    { category: "Sun", purchases: 2800, visitors: 7800 },
  ]

  const recentSales = [
    {
      id: "#152648",
      name: "iPhone 16 Pro Max 256GB",
      sales: 12,
      price: "$800.00",
      earning: "$9,600.00",
    },
    {
      id: "#136654",
      name: 'MacBook Air 15" M3 512GB',
      sales: 14,
      price: "$1,499.00",
      earning: "$20,986.00",
    },
    {
      id: "#315484",
      name: "Nike Air Max 270",
      sales: 40,
      price: "$159.95",
      earning: "$6,398.00",
    },
    {
      id: "#136654",
      name: "Apple Watch Series 10",
      sales: 42,
      price: "$420.26",
      earning: "$17,650.92",
    },
    {
      id: "#781245",
      name: 'iPad Pro 12.9" M2 256GB',
      sales: 27,
      price: "$1,099.00",
      earning: "$29,673.00",
    },
    {
      id: "#462164",
      name: "AirTag (4 Pack)",
      sales: 50,
      price: "$99.99",
      earning: "$4,999.50",
    },
    {
      id: "#846412",
      name: "Nike Dunk Low Retro",
      sales: 38,
      price: "$119.99",
      earning: "$4,559.62",
    },
  ]

  const navItems = [
    { id: "home", icon: Home, label: "Home" },
    { id: "finance", icon: DollarSign, label: "Finance" },
    { id: "analytics", icon: BarChart3, label: "Analytics" },
    { id: "customers", icon: Users, label: "Customers" },
    { id: "orders", icon: FileText, label: "Orders" },
    { id: "calendar", icon: Calendar, label: "Calendar" },
    { id: "messages", icon: Mail, label: "Messages" },
  ]

  return (
    <div className="min-h-screen p-8 font-mono">
      {/* HudSidebar */}
      <div className="border-border fixed top-0 left-0 z-50 flex h-full w-20 flex-col items-center border-r py-6">
        {/* Logo */}
        <div className="mb-8">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-900">
            <div className="text-2xl text-white">✱</div>
          </div>
        </div>

        {/* Nav Items */}
        <nav className="flex flex-1 flex-col gap-4">
          {navItems.map((item) => (
            <HudButton
              key={item.id}
              onClick={() => setActiveNav(item.id)}
              className={cn(
                "flex size-6 items-center justify-center transition-all",
                activeNav === item.id
                  ? "bg-blue-900 text-white shadow-lg shadow-blue-900/50"
                  : "text-white/60 hover:bg-white/5 hover:text-white"
              )}
              aria-label={item.label}
            >
              <item.icon className="text-foreground-secondary size-5" />
            </HudButton>
          ))}
        </nav>

        {/* Bottom Actions */}
        <div className="flex flex-col gap-4">
          <HudButton
            className="text-foreground-secondary hover:text-foreground-secondary hover:bg-foreground/5 flex size-6 items-center justify-center transition-all"
            aria-label="Settings"
          >
            <Settings className="text-foreground-secondary size-5" />
          </HudButton>
          <HudButton
            className="text-foreground-secondary hover:text-foreground-secondary hover:bg-foreground/5 flex size-6 items-center justify-center transition-all"
            aria-label="Logout"
          >
            <LogOut className="text-foreground-secondary size-5" />
          </HudButton>
        </div>
      </div>

      {/* Main Content */}
      <div className="ml-20 min-h-screen">
        {/* Header */}
        <header className="sticky top-0 z-40 border-b border-white/10 bg-[#1a1a1a]/95 px-8 py-4 backdrop-blur-sm">
          <div className="flex items-center justify-between">
            {/* Search */}
            <div className="max-w-md flex-1">
              <div className="relative">
                <Search className="text-foreground-secondary absolute top-1/2 left-3 size-4 -translate-y-1/2" />
                <HudInput
                  type="text"
                  placeholder="Search"
                  className="bg-foreground/5 border-border text-foreground-secondary placeholder:text-foreground-secondary focus:border-foreground/40 w-full border py-2 pr-4 pl-10 text-sm focus:outline-none"
                />
                <HudButton
                  variant="ghost"
                  size="sm"
                  className="text-foreground-secondary hover:text-foreground-secondary absolute top-1/2 right-3 -translate-y-1/2"
                >
                  <svg
                    className="size-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"
                    />
                  </svg>
                </HudButton>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-4">
              <HudButton
                variant="hologram"
                size="sm"
                className="flex items-center gap-2 rounded-lg bg-orange-500 px-4 py-2 text-sm font-medium transition-colors hover:bg-orange-600"
              >
                <Share2 className="text-foreground-secondary size-4" />
                Share
              </HudButton>
              <HudButton
                variant="hologram"
                size="sm"
                className="text-foreground-secondary hover:text-foreground-secondary hover:bg-foreground/5 relative flex size-6 items-center justify-center transition-all"
              >
                <Bell className="text-foreground-secondary size-5" />
                <span className="absolute top-2 right-2 size-2 rounded-full bg-orange-500" />
              </HudButton>
              <HudButton
                variant="hologram"
                size="sm"
                className="flex items-center gap-3 rounded-lg px-3 py-2 transition-all hover:bg-white/5"
              >
                <div className="flex size-8 items-center justify-center rounded-full bg-orange-500 text-sm font-bold">
                  JA
                </div>
                <div className="text-left">
                  <div className="text-foreground text-sm font-medium">
                    James Anderson
                  </div>
                  <div className="text-foreground-secondary text-xs">
                    j.anderson@email.com
                  </div>
                </div>
                <ChevronDown className="text-foreground-secondary size-4" />
              </HudButton>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="p-8">
          <div className="grid grid-cols-12 gap-6">
            {/* Total Sales - Large Card */}
            <div className="col-span-8">
              <HudStatCard
                title="Total Sales"
                value="$1,284,584"
                change={{ value: "+584.54%", trend: "up" }}
                subtitle="08 Jun; 27 Oct"
                info
                corners
                actions={
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 text-xs">
                      <div className="h-3 w-3 rounded-sm bg-orange-500" />
                      <span className="text-white/60">Income</span>
                      <span className="font-bold">$444,584</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs">
                      <div className="h-3 w-3 rounded-sm bg-[#d4a574]" />
                      <span className="text-white/60">Outcome</span>
                      <span className="font-bold">$112,256</span>
                    </div>
                  </div>
                }
                chart={
                  <HudBarChart
                    data={salesData}
                    series={[
                      { dataKey: "income", name: "Income", color: "#ff9f43" },
                      { dataKey: "outcome", name: "Outcome", color: "#d4a574" },
                    ]}
                    height={200}
                    barSize={8}
                    showGrid={false}
                    showAxes
                  />
                }
              />
            </div>

            {/* Revenue Card */}
            <div className="col-span-4">
              <HudStatCard
                title="Revenue"
                value="$137,425"
                change={{ value: "+25.54%", trend: "up" }}
                info
                corners
                actions={
                  <HudSelect
                    value="This year"
                    onValueChange={(value) => console.log(value)}
                  >
                    <HudSelectContent>
                      <HudSelectItem
                        value="This year"
                        className="text-foreground-secondary text-xs"
                      >
                        This year
                      </HudSelectItem>
                      <HudSelectItem
                        value="This month"
                        className="text-foreground-secondary text-xs"
                      >
                        This month
                      </HudSelectItem>
                      <HudSelectItem
                        value="This week"
                        className="text-foreground-secondary text-xs"
                      >
                        This week
                      </HudSelectItem>
                    </HudSelectContent>
                  </HudSelect>
                }
                chart={
                  <HudLineChart
                    data={revenueData}
                    series={[
                      { dataKey: "value", name: "Revenue", color: "#ff9f43" },
                    ]}
                    height={120}
                    showGrid={false}
                    showAxes={false}
                  />
                }
              />
            </div>

            {/* Items Sold */}
            <div className="col-span-4">
              <HudStatCard
                title="Items Sold"
                value="1,823"
                change={{ value: "+14.54%", trend: "up" }}
                info
                corners
                actions={
                  <HudSelect
                    value="Month"
                    onValueChange={(value) => console.log(value)}
                  >
                    <HudSelectContent>
                      <HudSelectItem
                        value="Month"
                        className="text-foreground-secondary text-xs"
                      >
                        Month
                      </HudSelectItem>
                      <HudSelectItem
                        value="Week"
                        className="text-foreground-secondary text-xs"
                      >
                        Week
                      </HudSelectItem>
                      <HudSelectItem
                        value="Year"
                        className="text-foreground-secondary text-xs"
                      >
                        Year
                      </HudSelectItem>
                    </HudSelectContent>
                  </HudSelect>
                }
                chart={
                  <HudLineChart
                    data={itemsSoldData}
                    series={[
                      { dataKey: "value", name: "Items", color: "#ff9f43" },
                    ]}
                    height={120}
                    showGrid={false}
                    showAxes={false}
                  />
                }
              />
            </div>

            {/* Orders Statistics Heatmap */}
            <div className="col-span-4">
              <HudContainer variant="notched" className="p-6">
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <h3 className="text-foreground-secondary font-mono text-xs tracking-wider uppercase">
                      Orders Statistics
                    </h3>
                    <HudButton
                      variant="ghost"
                      size="sm"
                      className="text-foreground-secondary hover:text-foreground-secondary"
                    >
                      <svg
                        className="size-4"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </HudButton>
                  </div>
                  <div className="flex gap-2">
                    <HudSelect
                      value="Month"
                      onValueChange={(value) => console.log(value)}
                    >
                      <HudSelectContent>
                        <HudSelectItem
                          value="Month"
                          className="text-foreground-secondary font-mono text-xs"
                        >
                          Month
                        </HudSelectItem>
                        <HudSelectItem
                          value="Week"
                          className="text-foreground-secondary font-mono text-xs"
                        >
                          Week
                        </HudSelectItem>
                      </HudSelectContent>
                    </HudSelect>
                    <HudSelect
                      value="Week"
                      onValueChange={(value) => console.log(value)}
                    >
                      <HudSelectContent>
                        <HudSelectItem
                          value="Week"
                          className="text-foreground-secondary font-mono text-xs"
                        >
                          Week
                        </HudSelectItem>
                        <HudSelectItem
                          value="Day"
                          className="text-foreground-secondary font-mono text-xs"
                        >
                          Day
                        </HudSelectItem>
                      </HudSelectContent>
                    </HudSelect>
                  </div>
                </div>
                <HudHeatmap
                  data={ordersHeatmapData}
                  labels={{
                    x: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
                    y: ["8am", "10am", "12am", "11am", "1pm", "2pm"],
                  }}
                  cellSize={32}
                  corners={false}
                />
              </HudContainer>
            </div>

            {/* Product Grid */}
            <div className="col-span-4">
              <HudContainer variant="notched" className="p-6">
                <HudProductGrid
                  products={products}
                  columns={2}
                  corners={false}
                />
              </HudContainer>
            </div>

            {/* Recent Sales Table */}
            <div className="col-span-8">
              <HudContainer variant="notched" className="p-6">
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <h3 className="text-foreground-secondary font-mono text-xs tracking-wider uppercase">
                      Recent Sales
                    </h3>
                    <HudButton
                      variant="ghost"
                      size="sm"
                      className="text-foreground-secondary hover:text-foreground-secondary"
                    >
                      <svg
                        className="size-4"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </HudButton>
                  </div>
                  <div className="flex gap-2">
                    <HudButton
                      variant="ghost"
                      size="sm"
                      className="text-foreground-secondary hover:text-foreground-secondary hover:bg-foreground/5 flex size-6 items-center justify-center transition-all"
                    >
                      <Search className="text-foreground-secondary size-4" />
                    </HudButton>
                    <HudButton
                      variant="ghost"
                      size="sm"
                      className="text-foreground-secondary hover:text-foreground-secondary hover:bg-foreground/5 flex size-6 items-center justify-center transition-all"
                    >
                      <Download className="text-foreground-secondary size-4" />
                    </HudButton>
                    <HudButton
                      variant="ghost"
                      size="sm"
                      className="text-foreground-secondary hover:text-foreground-secondary hover:bg-foreground/5 flex size-6 items-center justify-center transition-all"
                    >
                      <MoreHorizontal className="text-foreground-secondary size-4" />
                    </HudButton>
                  </div>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-white/10">
                        <th className="px-4 py-3 text-left font-mono text-xs text-white/60 uppercase">
                          ID
                        </th>
                        <th className="px-4 py-3 text-left font-mono text-xs text-white/60 uppercase">
                          Name
                        </th>
                        <th className="px-4 py-3 text-left font-mono text-xs text-white/60 uppercase">
                          Sales
                        </th>
                        <th className="px-4 py-3 text-left font-mono text-xs text-white/60 uppercase">
                          Price
                        </th>
                        <th className="px-4 py-3 text-left font-mono text-xs text-white/60 uppercase">
                          Earning
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentSales.map((sale, index) => (
                        <tr
                          key={index}
                          className="cursor-pointer border-b border-white/5 transition-colors hover:bg-white/5"
                        >
                          <td className="px-4 py-3 font-mono text-white/80">
                            {sale.id}
                          </td>
                          <td className="px-4 py-3 text-white/80">
                            {sale.name}
                          </td>
                          <td className="px-4 py-3 font-mono text-white/80">
                            {sale.sales}
                          </td>
                          <td className="px-4 py-3 font-mono text-white/80">
                            {sale.price}
                          </td>
                          <td className="px-4 py-3 font-mono font-bold text-white">
                            {sale.earning}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </HudContainer>
            </div>

            {/* Top Categories */}
            <div className="col-span-4">
              <HudContainer variant="notched" className="p-6">
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <h3 className="text-foreground-secondary font-mono text-xs tracking-wider uppercase">
                      Top Categories
                    </h3>
                    <HudButton
                      variant="ghost"
                      size="sm"
                      className="text-foreground-secondary hover:text-foreground-secondary"
                    >
                      <svg
                        className="size-4"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </HudButton>
                  </div>
                  <HudButton
                    variant="ghost"
                    size="sm"
                    className="text-foreground-secondary hover:text-foreground-secondary"
                  >
                    <MoreHorizontal className="text-foreground-secondary size-4" />
                  </HudButton>
                </div>
                <HudDonutChart
                  data={categoryData}
                  size={180}
                  showLegend
                  showTotal
                  corners={false}
                />
              </HudContainer>
            </div>

            {/* Website Traffic */}
            <div className="col-span-4">
              <div className="hud-corners rounded-lg border border-white/10 bg-[#1a1a1a] p-4">
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <h3 className="text-foreground-secondary font-mono text-xs tracking-wider uppercase">
                      Website Traffic
                    </h3>
                    <HudButton
                      variant="ghost"
                      size="sm"
                      className="text-foreground-secondary hover:text-foreground-secondary"
                    >
                      <svg
                        className="size-4"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </HudButton>
                  </div>
                  <HudSelect
                    value="Week"
                    onValueChange={(value) => console.log(value)}
                  >
                    <HudSelectContent>
                      <HudSelectItem
                        value="Week"
                        className="text-foreground-secondary font-mono text-xs"
                      >
                        Week
                      </HudSelectItem>
                      <HudSelectItem
                        value="Month"
                        className="text-foreground-secondary font-mono text-xs"
                      >
                        Month
                      </HudSelectItem>
                    </HudSelectContent>
                  </HudSelect>
                </div>
                <div className="mb-4 flex items-center gap-4">
                  <div className="flex items-center gap-2 text-xs">
                    <div className="h-3 w-3 rounded-sm bg-orange-500" />
                    <span className="text-foreground-secondary">
                      Visitors with Purchases
                    </span>
                    <span className="text-foreground font-bold">4,346</span>
                  </div>
                </div>
                <div className="mb-4 flex items-center gap-2 text-xs">
                  <div
                    className="h-3 w-3 rounded-sm"
                    style={{
                      backgroundColor: "#d4a574",
                      backgroundImage:
                        "repeating-linear-gradient(45deg, #d4a574, #d4a574 2px, rgba(0,0,0,0.3) 2px, rgba(0,0,0,0.3) 4px)",
                    }}
                  />
                  <span className="text-foreground-secondary">
                    Total Visitors
                  </span>
                  <span className="text-foreground font-bold">13,846</span>
                </div>
                <HudBarChart
                  data={trafficData}
                  series={[
                    {
                      dataKey: "purchases",
                      name: "Purchases",
                      color: "#ff9f43",
                    },
                    { dataKey: "visitors", name: "Visitors", color: "#d4a574" },
                  ]}
                  height={180}
                  barSize={16}
                  showGrid={false}
                  showAxes
                />
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
