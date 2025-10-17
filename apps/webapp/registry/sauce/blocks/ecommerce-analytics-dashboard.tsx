"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import {
  Home,
  DollarSign,
  BarChart3,
  Users,
  FileText,
  Calendar,
  Mail,
  Settings,
  LogOut,
  Search,
  Share2,
  Bell,
  ChevronDown,
  Download,
  MoreHorizontal,
} from "lucide-react"
import { HudStatCard } from "@/registry/sauce/ui/hud-stat-card"
import { HudBarChart } from "@/registry/sauce/ui/hud-bar-chart"
import { HudLineChart } from "@/registry/sauce/ui/hud-line-chart"
import { HudProductGrid } from "@/registry/sauce/ui/hud-product-grid"
import { HudDonutChart } from "@/registry/sauce/ui/hud-donut-chart"
import { HudHeatmap } from "@/registry/sauce/ui/hud-heatmap"

export interface EcommerceAnalyticsDashboardProps extends React.HTMLAttributes<HTMLDivElement> {
  userName?: string
  userEmail?: string
  userAvatar?: string
}

const EcommerceAnalyticsDashboard = React.forwardRef<HTMLDivElement, EcommerceAnalyticsDashboardProps>(
  ({ className, userName = "James Anderson", userEmail = "j.anderson@email.com", userAvatar, ...props }, ref) => {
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
        image: "https://images.unsplash.com/photo-1592286927505-2fd0d113e4e7?w=200&h=200&fit=crop",
        sales: 1266,
        badge: "hot" as const,
      },
      {
        id: "2",
        name: "Sony WH-1000XM5",
        image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=200&h=200&fit=crop",
        sales: 482,
      },
      {
        id: "3",
        name: "Nike Dunk Low",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200&h=200&fit=crop",
        sales: 388,
      },
      {
        id: "4",
        name: "Air Max Terracape",
        image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=200&h=200&fit=crop",
        sales: 558,
      },
      {
        id: "5",
        name: "Apple Watch Series 10",
        image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=200&h=200&fit=crop",
        sales: 956,
      },
    ]

    const categoryData = [
      { name: "Electronics", value: 2284, color: "#ff9f43" },
      { name: "Fashion", value: 1284, color: "#d4a574", pattern: "striped" as const },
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
      { id: "#152648", name: "iPhone 16 Pro Max 256GB", sales: 12, price: "$800.00", earning: "$9,600.00" },
      { id: "#136654", name: 'MacBook Air 15" M3 512GB', sales: 14, price: "$1,499.00", earning: "$20,986.00" },
      { id: "#315484", name: "Nike Air Max 270", sales: 40, price: "$159.95", earning: "$6,398.00" },
      { id: "#136654", name: "Apple Watch Series 10", sales: 42, price: "$420.26", earning: "$17,650.92" },
      { id: "#781245", name: 'iPad Pro 12.9" M2 256GB', sales: 27, price: "$1,099.00", earning: "$29,673.00" },
      { id: "#462164", name: "AirTag (4 Pack)", sales: 50, price: "$99.99", earning: "$4,999.50" },
      { id: "#846412", name: "Nike Dunk Low Retro", sales: 38, price: "$119.99", earning: "$4,559.62" },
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
      <div ref={ref} className={cn("min-h-screen bg-[#0a0a0a] text-white", className)} {...props}>
        {/* HudSidebar */}
        <div className="fixed left-0 top-0 h-full w-20 bg-[#1a1a1a] border-r border-white/10 flex flex-col items-center py-6 z-50">
          {/* Logo */}
          <div className="mb-8">
            <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center">
              <div className="text-white text-2xl">✱</div>
            </div>
          </div>

          {/* Nav Items */}
          <nav className="flex-1 flex flex-col gap-4">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveNav(item.id)}
                className={cn(
                  "w-12 h-12 rounded-lg flex items-center justify-center transition-all",
                  activeNav === item.id
                    ? "bg-orange-500 text-white shadow-lg shadow-orange-500/50"
                    : "text-white/60 hover:text-white hover:bg-white/5",
                )}
                aria-label={item.label}
              >
                <item.icon className="w-5 h-5" />
              </button>
            ))}
          </nav>

          {/* Bottom Actions */}
          <div className="flex flex-col gap-4">
            <button
              className="w-12 h-12 rounded-lg flex items-center justify-center text-white/60 hover:text-white hover:bg-white/5 transition-all"
              aria-label="Settings"
            >
              <Settings className="w-5 h-5" />
            </button>
            <button
              className="w-12 h-12 rounded-lg flex items-center justify-center text-white/60 hover:text-white hover:bg-white/5 transition-all"
              aria-label="Logout"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="ml-20 min-h-screen">
          {/* Header */}
          <header className="sticky top-0 z-40 bg-[#1a1a1a]/95 backdrop-blur-sm border-b border-white/10 px-8 py-4">
            <div className="flex items-center justify-between">
              {/* Search */}
              <div className="flex-1 max-w-md">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                  <input
                    type="text"
                    placeholder="Search"
                    className="w-full bg-black/40 border border-white/10 rounded-lg pl-10 pr-4 py-2 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-orange-500/50"
                  />
                  <button className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"
                      />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-4">
                <button className="px-4 py-2 bg-orange-500 hover:bg-orange-600 rounded-lg text-sm font-medium flex items-center gap-2 transition-colors">
                  <Share2 className="w-4 h-4" />
                  Share
                </button>
                <button className="w-10 h-10 rounded-lg flex items-center justify-center text-white/60 hover:text-white hover:bg-white/5 transition-all relative">
                  <Bell className="w-5 h-5" />
                  <span className="absolute top-2 right-2 w-2 h-2 bg-orange-500 rounded-full" />
                </button>
                <button className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-white/5 transition-all">
                  <div className="w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center text-sm font-bold">
                    JA
                  </div>
                  <div className="text-left">
                    <div className="text-sm font-medium">{userName}</div>
                    <div className="text-xs text-white/60">{userEmail}</div>
                  </div>
                  <ChevronDown className="w-4 h-4 text-white/60" />
                </button>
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
                        <div className="w-3 h-3 bg-orange-500 rounded-sm" />
                        <span className="text-white/60">Income</span>
                        <span className="font-bold">$444,584</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs">
                        <div className="w-3 h-3 bg-[#d4a574] rounded-sm" />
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
                    <select className="text-xs bg-transparent border border-white/10 rounded px-2 py-1 text-white/60">
                      <option>This year</option>
                      <option>This month</option>
                      <option>This week</option>
                    </select>
                  }
                  chart={
                    <HudLineChart
                      data={revenueData}
                      series={[{ dataKey: "value", name: "Revenue", color: "#ff9f43" }]}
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
                    <select className="text-xs bg-transparent border border-white/10 rounded px-2 py-1 text-white/60">
                      <option>Month</option>
                      <option>Week</option>
                      <option>Year</option>
                    </select>
                  }
                  chart={
                    <HudLineChart
                      data={itemsSoldData}
                      series={[{ dataKey: "value", name: "Items", color: "#ff9f43" }]}
                      height={120}
                      showGrid={false}
                      showAxes={false}
                    />
                  }
                />
              </div>

              {/* Orders Statistics Heatmap */}
              <div className="col-span-4">
                <div className="bg-[#1a1a1a] border border-white/10 rounded-lg p-4 hud-corners">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <h3 className="text-xs font-mono text-white/60 uppercase tracking-wider">Orders Statistics</h3>
                      <button className="text-white/40 hover:text-white">
                        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                          <path
                            fillRule="evenodd"
                            d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </button>
                    </div>
                    <div className="flex gap-2">
                      <select className="text-xs bg-transparent border border-white/10 rounded px-2 py-1 text-white/60">
                        <option>Month</option>
                        <option>Week</option>
                      </select>
                      <select className="text-xs bg-transparent border border-white/10 rounded px-2 py-1 text-white/60">
                        <option>Week</option>
                        <option>Day</option>
                      </select>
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
                </div>
              </div>

              {/* Product Grid */}
              <div className="col-span-4">
                <div className="bg-[#1a1a1a] border border-white/10 rounded-lg p-4 hud-corners">
                  <HudProductGrid products={products} columns={2} corners={false} />
                </div>
              </div>

              {/* Recent Sales Table */}
              <div className="col-span-8">
                <div className="bg-[#1a1a1a] border border-white/10 rounded-lg p-4 hud-corners">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <h3 className="text-xs font-mono text-white/60 uppercase tracking-wider">Recent Sales</h3>
                      <button className="text-white/40 hover:text-white">
                        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                          <path
                            fillRule="evenodd"
                            d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </button>
                    </div>
                    <div className="flex gap-2">
                      <button className="w-8 h-8 rounded flex items-center justify-center text-white/40 hover:text-white hover:bg-white/5">
                        <Search className="w-4 h-4" />
                      </button>
                      <button className="w-8 h-8 rounded flex items-center justify-center text-white/40 hover:text-white hover:bg-white/5">
                        <Download className="w-4 h-4" />
                      </button>
                      <button className="w-8 h-8 rounded flex items-center justify-center text-white/40 hover:text-white hover:bg-white/5">
                        <MoreHorizontal className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-white/10">
                          <th className="text-left py-3 px-4 text-xs font-mono text-white/60 uppercase">ID</th>
                          <th className="text-left py-3 px-4 text-xs font-mono text-white/60 uppercase">Name</th>
                          <th className="text-left py-3 px-4 text-xs font-mono text-white/60 uppercase">Sales</th>
                          <th className="text-left py-3 px-4 text-xs font-mono text-white/60 uppercase">Price</th>
                          <th className="text-left py-3 px-4 text-xs font-mono text-white/60 uppercase">Earning</th>
                        </tr>
                      </thead>
                      <tbody>
                        {recentSales.map((sale, index) => (
                          <tr
                            key={index}
                            className="border-b border-white/5 hover:bg-white/5 transition-colors cursor-pointer"
                          >
                            <td className="py-3 px-4 font-mono text-white/80">{sale.id}</td>
                            <td className="py-3 px-4 text-white/80">{sale.name}</td>
                            <td className="py-3 px-4 font-mono text-white/80">{sale.sales}</td>
                            <td className="py-3 px-4 font-mono text-white/80">{sale.price}</td>
                            <td className="py-3 px-4 font-mono text-white font-bold">{sale.earning}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              {/* Top Categories */}
              <div className="col-span-4">
                <div className="bg-[#1a1a1a] border border-white/10 rounded-lg p-4 hud-corners">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <h3 className="text-xs font-mono text-white/60 uppercase tracking-wider">Top Categories</h3>
                      <button className="text-white/40 hover:text-white">
                        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                          <path
                            fillRule="evenodd"
                            d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </button>
                    </div>
                    <button className="text-white/40 hover:text-white">
                      <MoreHorizontal className="w-4 h-4" />
                    </button>
                  </div>
                  <HudDonutChart data={categoryData} size={180} showLegend showTotal corners={false} />
                </div>
              </div>

              {/* Website Traffic */}
              <div className="col-span-4">
                <div className="bg-[#1a1a1a] border border-white/10 rounded-lg p-4 hud-corners">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <h3 className="text-xs font-mono text-white/60 uppercase tracking-wider">Website Traffic</h3>
                      <button className="text-white/40 hover:text-white">
                        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                          <path
                            fillRule="evenodd"
                            d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </button>
                    </div>
                    <select className="text-xs bg-transparent border border-white/10 rounded px-2 py-1 text-white/60">
                      <option>Week</option>
                      <option>Month</option>
                    </select>
                  </div>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="flex items-center gap-2 text-xs">
                      <div className="w-3 h-3 bg-orange-500 rounded-sm" />
                      <span className="text-white/60">Visitors with Purchases</span>
                      <span className="font-bold">4,346</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-xs mb-4">
                    <div
                      className="w-3 h-3 rounded-sm"
                      style={{
                        backgroundColor: "#d4a574",
                        backgroundImage:
                          "repeating-linear-gradient(45deg, #d4a574, #d4a574 2px, rgba(0,0,0,0.3) 2px, rgba(0,0,0,0.3) 4px)",
                      }}
                    />
                    <span className="text-white/60">Total Visitors</span>
                    <span className="font-bold">13,846</span>
                  </div>
                  <HudBarChart
                    data={trafficData}
                    series={[
                      { dataKey: "purchases", name: "Purchases", color: "#ff9f43" },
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
  },
)
EcommerceAnalyticsDashboard.displayName = "EcommerceAnalyticsDashboard"

export { EcommerceAnalyticsDashboard }
