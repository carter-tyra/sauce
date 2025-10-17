"use client"

import { useState } from "react"
import {
  Home,
  LayoutDashboard,
  Users,
  Settings,
  FileText,
  BarChart3,
  Bell,
  Mail,
  Calendar,
  Folder,
  Menu,
  MessageSquare,
  Inbox,
  Star,
  Archive,
  Trash2,
} from "lucide-react"
import { HudSidebarCommand } from "@/registry/sauce/ui/hud-sidebar-command"
import { HudSidebarFloating } from "@/registry/sauce/ui/hud-sidebar-floating"
import { HudSidebarRail } from "@/registry/sauce/ui/hud-sidebar-rail"
import { HudSidebarTree, type TreeNode } from "@/registry/sauce/ui/hud-sidebar-tree"
import { HudSidebarDashboard, type Widget } from "@/registry/sauce/ui/hud-sidebar-dashboard"
import { HudSidebarTabbed, type Tab } from "@/registry/sauce/ui/hud-sidebar-tabbed"
import { HudSidebarMinimal } from "@/registry/sauce/ui/hud-sidebar-minimal"
import { HudButton } from "@/registry/sauce/ui/hud-button"
import { HudBadge } from "@/registry/sauce/ui/hud-badge"
import { HudCard } from "@/registry/sauce/ui/hud-card"
import { HudSparkline } from "@/registry/sauce/ui/hud-sparkline"
import { HudGauge } from "@/registry/sauce/ui/hud-gauge"

export default function SidebarVariantsPage() {
  const [floatingOpen, setFloatingOpen] = useState(false)
  const [activeDemo, setActiveDemo] = useState<
    "command" | "floating" | "rail" | "tree" | "dashboard" | "tabbed" | "minimal"
  >("command")
  // Sample data for sidebars
  const commandSections = [
    {
      id: "main",
      title: "Main Navigation",
      badge: "4",
      defaultOpen: true,
      items: [
        { id: "home", label: "Home", icon: <Home className="w-4 h-4" />, active: true },
        { id: "dashboard", label: "Dashboard", icon: <LayoutDashboard className="w-4 h-4" />, badge: "NEW" },
        {
          id: "users",
          label: "Users",
          icon: <Users className="w-4 h-4" />,
          badge: 12,
          children: [
            { id: "all-users", label: "All Users", onClick: () => console.log("All Users") },
            { id: "active-users", label: "Active", badge: 8, onClick: () => console.log("Active") },
            { id: "inactive-users", label: "Inactive", badge: 4, onClick: () => console.log("Inactive") },
          ],
        },
        { id: "analytics", label: "Analytics", icon: <BarChart3 className="w-4 h-4" /> },
      ],
    },
    {
      id: "content",
      title: "Content",
      defaultOpen: true,
      items: [
        { id: "documents", label: "Documents", icon: <FileText className="w-4 h-4" />, badge: 23 },
        { id: "folders", label: "Folders", icon: <Folder className="w-4 h-4" /> },
      ],
    },
    {
      id: "system",
      title: "System",
      items: [
        { id: "notifications", label: "Notifications", icon: <Bell className="w-4 h-4" />, badge: 5 },
        { id: "messages", label: "Messages", icon: <Mail className="w-4 h-4" />, badge: 3 },
        { id: "calendar", label: "Calendar", icon: <Calendar className="w-4 h-4" /> },
        { id: "settings", label: "Settings", icon: <Settings className="w-4 h-4" /> },
      ],
    },
  ]

  const floatingItems = [
    { id: "home", label: "Home", icon: <Home className="w-5 h-5" />, active: true },
    { id: "dashboard", label: "Dashboard", icon: <LayoutDashboard className="w-5 h-5" />, badge: "NEW" },
    { id: "users", label: "Users", icon: <Users className="w-5 h-5" />, badge: 12 },
    { id: "analytics", label: "Analytics", icon: <BarChart3 className="w-5 h-5" /> },
    { id: "documents", label: "Documents", icon: <FileText className="w-5 h-5" />, badge: 23 },
    { id: "notifications", label: "Notifications", icon: <Bell className="w-5 h-5" />, badge: 5 },
    { id: "settings", label: "Settings", icon: <Settings className="w-5 h-5" /> },
  ]

  const railItems = [
    { id: "home", label: "Home", icon: <Home className="w-5 h-5" />, active: true },
    { id: "dashboard", label: "Dashboard", icon: <LayoutDashboard className="w-5 h-5" />, badge: "NEW" },
    { id: "users", label: "Users", icon: <Users className="w-5 h-5" />, badge: 12 },
    { id: "analytics", label: "Analytics", icon: <BarChart3 className="w-5 h-5" /> },
    { id: "documents", label: "Documents", icon: <FileText className="w-5 h-5" />, badge: 23 },
    { id: "settings", label: "Settings", icon: <Settings className="w-5 h-5" /> },
  ]
  
  const treeData: TreeNode[] = [
    {
      id: "root",
      label: "Projects",
      type: "folder",
      icon: Folder,
      children: [
        {
          id: "project-1",
          label: "SauceUI Registry",
          type: "folder",
          icon: Folder,
          badge: 12,
          children: [
            { id: "components", label: "Components", type: "folder", icon: Folder, badge: 45 },
            { id: "docs", label: "Documentation", type: "folder", icon: FileText },
            { id: "examples", label: "Examples", type: "folder", icon: Folder, badge: 8 },
          ],
        },
        {
          id: "project-2",
          label: "Dashboard App",
          type: "folder",
          icon: Folder,
          children: [
            { id: "src", label: "Source", type: "folder", icon: Folder },
            { id: "public", label: "Public", type: "folder", icon: Folder },
          ],
        },
      ],
    },
    {
      id: "documents",
      label: "Documents",
      type: "folder",
      icon: FileText,
      children: [
        { id: "readme", label: "README.md", type: "file", icon: FileText },
        { id: "license", label: "LICENSE", type: "file", icon: FileText },
      ],
    },
  ]

  const dashboardWidgets: Widget[] = [
    {
      id: "cpu",
      title: "CPU Usage",
      type: "metric",
      size: "sm",
      refreshable: true,
      collapsible: true,
      content: (
        <div className="space-y-2">
          <HudGauge value={67} size="sm" label="67%" />
          <div className="text-[10px] font-mono text-hud-text-muted">4 cores active</div>
        </div>
      ),
    },
    {
      id: "memory",
      title: "Memory",
      type: "metric",
      size: "sm",
      refreshable: true,
      collapsible: true,
      content: (
        <div className="space-y-2">
          <HudGauge value={82} size="sm" label="82%" />
          <div className="text-[10px] font-mono text-hud-text-muted">13.1 GB / 16 GB</div>
        </div>
      ),
    },
    {
      id: "activity",
      title: "Activity",
      type: "chart",
      size: "md",
      refreshable: true,
      content: (
        <div className="space-y-2">
          <HudSparkline data={[45, 52, 48, 61, 58, 67, 72, 68, 75, 82]} height={60} />
          <div className="flex justify-between text-[10px] font-mono text-hud-text-muted">
            <span>Last 10 min</span>
            <span className="text-green-400">+12%</span>
          </div>
        </div>
      ),
    },
    {
      id: "alerts",
      title: "System Alerts",
      type: "list",
      size: "md",
      collapsible: true,
      content: (
        <div className="space-y-2 text-xs font-mono">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-yellow-400 rounded-full" />
            <span className="text-hud-text-muted">High memory usage</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-400 rounded-full" />
            <span className="text-hud-text-muted">Backup completed</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-blue-400 rounded-full" />
            <span className="text-hud-text-muted">Update available</span>
          </div>
        </div>
      ),
    },
  ]

  const tabbedTabs: Tab[] = [
    {
      id: "inbox",
      label: "Inbox",
      icon: Inbox,
      badge: 12,
      content: (
        <div className="space-y-2">
          {[1, 2, 3, 4, 5].map((i) => (
            <div
              key={i}
              className="p-2 border border-hud-border rounded hover:bg-hud-background-secondary cursor-pointer"
            >
              <div className="text-xs font-mono text-hud-text">Message {i}</div>
              <div className="text-[10px] font-mono text-hud-text-muted">Preview text...</div>
            </div>
          ))}
        </div>
      ),
    },
    {
      id: "starred",
      label: "Starred",
      icon: Star,
      badge: 3,
      content: (
        <div className="space-y-2">
          {[1, 2, 3].map((i) => (
            <div key={i} className="p-2 border border-hud-border rounded">
              <div className="text-xs font-mono text-hud-text">Starred {i}</div>
            </div>
          ))}
        </div>
      ),
    },
    {
      id: "archive",
      label: "Archive",
      icon: Archive,
      content: <div className="text-xs font-mono text-hud-text-muted text-center py-8">No archived messages</div>,
    },
    {
      id: "trash",
      label: "Trash",
      icon: Trash2,
      badge: 5,
      content: (
        <div className="space-y-2">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="p-2 border border-hud-border rounded opacity-50">
              <div className="text-xs font-mono text-hud-text">Deleted {i}</div>
            </div>
          ))}
        </div>
      ),
    },
  ]

  const minimalItems = [
    { id: "home", label: "Home", icon: Home, active: true },
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard, badge: 3 },
    { id: "analytics", label: "Analytics", icon: BarChart3 },
    { id: "messages", label: "Messages", icon: MessageSquare, badge: 12 },
    { id: "calendar", label: "Calendar", icon: Calendar },
    { id: "documents", label: "Documents", icon: FileText, badge: 5 },
    { id: "settings", label: "Settings", icon: Settings },
  ]

  return (
    <div className="min-h-screen bg-hud-bg text-hud-text">
      {/* Header */}
      <div className="border-b-2 border-hud-border bg-hud-bg/95 backdrop-blur-sm sticky top-0 z-30">
        <div className="container mx-auto px-6 py-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-4xl font-brut-bold text-hud-text mb-2">HUD SIDEBAR VARIANTS</h1>
              <p className="text-muted-foreground font-mono text-xs uppercase tracking-[-0.03em]">
                Creative monochromatic sidebar designs for modern applications
              </p>
            </div>
            <HudBadge variant="default" className="text-[10px] uppercase tracking-[-0.03em] font-mono text-white/60 py-1 px-2">
              // 7 VARIANTS
            </HudBadge>
          </div>

          {/* Variant Selector */}
          <div className="flex gap-2 flex-wrap">
            <HudButton
              variant={activeDemo === "command" ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveDemo("command")}
            >
              Command
            </HudButton>
            <HudButton
              variant={activeDemo === "floating" ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveDemo("floating")}
            >
              Floating
            </HudButton>
            <HudButton
              variant={activeDemo === "rail" ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveDemo("rail")}
            >
              Rail
            </HudButton>
            <HudButton
              variant={activeDemo === "tree" ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveDemo("tree")}
            >
              Tree
            </HudButton>
            <HudButton
              variant={activeDemo === "dashboard" ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveDemo("dashboard")}
            >
              Dashboard
            </HudButton>
            <HudButton
              variant={activeDemo === "tabbed" ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveDemo("tabbed")}
            >
              Tabbed
            </HudButton>
            <HudButton
              variant={activeDemo === "minimal" ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveDemo("minimal")}
            >
              Minimal
            </HudButton>
          </div>
        </div>
      </div>

      {/* Demo Section */}
      <div className="container mx-auto px-6 py-8">
        {/* Command Sidebar Demo */}
        {activeDemo === "command" && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-mono font-bold mb-2">Command Sidebar</h2>
              <p className="text-hud-text-secondary font-mono text-sm mb-4">
                Feature-rich sidebar with sections, search, nested navigation, and badges
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Normal Width */}
              <HudCard title="Normal Width" corners grid>
                <div className="h-[600px] relative">
                  <HudSidebarCommand
                    sections={commandSections}
                    header={
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 border-2 border-hud-accent bg-hud-accent/10 flex items-center justify-center">
                          <div className="w-3 h-3 bg-hud-accent" />
                        </div>
                        <div>
                          <div className="text-sm font-mono font-bold text-hud-text">COMMAND</div>
                          <div className="text-[10px] font-mono text-hud-text-muted">v2.0.0</div>
                        </div>
                      </div>
                    }
                    footer={
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full border-2 border-hud-border bg-hud-accent/10" />
                        <div className="flex-1">
                          <div className="text-xs font-mono text-hud-text">Admin User</div>
                          <div className="text-[10px] font-mono text-hud-text-muted">admin@system.io</div>
                        </div>
                      </div>
                    }
                    width="md"
                    corners
                    glow
                  />
                </div>
              </HudCard>

              {/* Collapsed */}
              <HudCard title="Collapsed Mode" corners grid>
                <div className="h-[600px] relative">
                  <HudSidebarCommand
                    sections={commandSections}
                    header={
                      <div className="w-8 h-8 border-2 border-hud-accent bg-hud-accent/10 flex items-center justify-center mx-auto">
                        <div className="w-3 h-3 bg-hud-accent" />
                      </div>
                    }
                    defaultCollapsed
                    corners
                  />
                </div>
              </HudCard>
            </div>
          </div>
        )}

        {/* Floating Sidebar Demo */}
        {activeDemo === "floating" && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-mono font-bold mb-2">Floating Sidebar</h2>
              <p className="text-hud-text-secondary font-mono text-sm mb-4">
                Overlay sidebar with backdrop blur and smooth animations
              </p>
            </div>

            <HudCard title="Interactive Demo" corners grid>
              <div className="p-8 space-y-4">
                <p className="text-sm font-mono text-hud-text-secondary">
                  Click the button below to open the floating sidebar. It appears as an overlay with backdrop blur.
                </p>
                <HudButton onClick={() => setFloatingOpen(true)}>
                  Open Floating Sidebar
                </HudButton>

                <div className="grid grid-cols-2 gap-4 pt-4">
                  <div className="p-4 border-2 border-hud-border">
                    <div className="text-xs font-mono text-hud-text-muted mb-1">POSITION</div>
                    <div className="text-sm font-mono text-hud-text">Left / Right</div>
                  </div>
                  <div className="p-4 border-2 border-hud-border">
                    <div className="text-xs font-mono text-hud-text-muted mb-1">BACKDROP</div>
                    <div className="text-sm font-mono text-hud-text">Blur Effect</div>
                  </div>
                  <div className="p-4 border-2 border-hud-border">
                    <div className="text-xs font-mono text-hud-text-muted mb-1">ANIMATION</div>
                    <div className="text-sm font-mono text-hud-text">Spring</div>
                  </div>
                  <div className="p-4 border-2 border-hud-border">
                    <div className="text-xs font-mono text-hud-text-muted mb-1">WIDTH</div>
                    <div className="text-sm font-mono text-hud-text">SM / MD / LG</div>
                  </div>
                </div>
              </div>
            </HudCard>

            <HudSidebarFloating
              items={floatingItems}
              header={
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 border-2 border-hud-accent bg-hud-accent/10 flex items-center justify-center">
                    <div className="w-3 h-3 bg-hud-accent" />
                  </div>
                  <div>
                    <div className="text-sm font-mono font-bold text-hud-text">FLOATING</div>
                    <div className="text-[10px] font-mono text-hud-text-muted">Navigation</div>
                  </div>
                </div>
              }
              footer={
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full border-2 border-hud-border bg-hud-accent/10" />
                  <div className="flex-1">
                    <div className="text-xs font-mono text-hud-text">User Profile</div>
                    <div className="text-[10px] font-mono text-hud-text-muted">user@example.com</div>
                  </div>
                </div>
              }
              open={floatingOpen}
              onOpenChange={setFloatingOpen}
              position="left"
              width="md"
              corners
              glow
            />
          </div>
        )}

        {/* Rail Sidebar Demo */}
        {activeDemo === "rail" && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-mono font-bold mb-2">Rail Sidebar</h2>
              <p className="text-hud-text-secondary font-mono text-sm mb-4">
                Icon-only rail that expands on hover with smooth transitions
              </p>
            </div>

            <HudCard title="Hover to Expand" corners grid>
              <div className="h-[600px] relative">
                <HudSidebarRail
                  items={railItems}
                  header={
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 border-2 border-hud-accent bg-hud-accent/10 flex items-center justify-center">
                        <div className="w-3 h-3 bg-hud-accent" />
                      </div>
                      <div>
                        <div className="text-sm font-mono font-bold text-hud-text">RAIL</div>
                        <div className="text-[10px] font-mono text-hud-text-muted">Hover to expand</div>
                      </div>
                    </div>
                  }
                  footer={
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full border-2 border-hud-border bg-hud-accent/10" />
                      <div className="flex-1">
                        <div className="text-xs font-mono text-hud-text">Profile</div>
                        <div className="text-[10px] font-mono text-hud-text-muted">Online</div>
                      </div>
                    </div>
                  }
                  expandedWidth="md"
                  corners
                  glow
                />
              </div>
            </HudCard>
          </div>
        )}

         {/* Tree Sidebar Demo */}
         {activeDemo === "tree" && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-mono font-bold mb-2">Tree Navigation Sidebar</h2>
              <p className="text-hud-text-secondary font-mono text-sm mb-4">
                Hierarchical tree structure with expandable nodes, search, and nested navigation
              </p>
            </div>

            <HudCard title="File Explorer Style" corners grid>
              <div className="h-[600px] relative">
                <HudSidebarTree
                  data={treeData}
                  width={300}
                  searchable
                  showLines
                  corners
                  glow="subtle"
                  onNodeClick={(node) => console.log("Clicked:", node.label)}
                />
              </div>
            </HudCard>
          </div>
        )}

        {/* Dashboard Sidebar Demo */}
        {activeDemo === "dashboard" && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-mono font-bold mb-2">Dashboard Sidebar</h2>
              <p className="text-hud-text-secondary font-mono text-sm mb-4">
                Widget-based sidebar with live data, metrics, charts, and collapsible sections
              </p>
            </div>

            <HudCard title="Live Metrics" corners grid>
              <div className="h-[600px] relative">
                <HudSidebarDashboard
                  widgets={dashboardWidgets}
                  width={320}
                  allowCustomize
                  corners
                  glow="subtle"
                  onWidgetClick={(widget) => console.log("Clicked:", widget.title)}
                  onRefresh={(id) => console.log("Refresh:", id)}
                />
              </div>
            </HudCard>
          </div>
        )}

        {/* Tabbed Sidebar Demo */}
        {activeDemo === "tabbed" && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-mono font-bold mb-2">Tabbed Sidebar</h2>
              <p className="text-hud-text-secondary font-mono text-sm mb-4">
                Multiple panels accessible via tabs with smooth transitions and badge indicators
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <HudCard title="Horizontal Tabs" corners grid>
                <div className="h-[600px] relative">
                  <HudSidebarTabbed
                    tabs={tabbedTabs}
                    orientation="horizontal"
                    tabPosition="top"
                    width={300}
                    corners
                    glow="subtle"
                  />
                </div>
              </HudCard>

              <HudCard title="Vertical Tabs" corners grid>
                <div className="h-[600px] relative">
                  <HudSidebarTabbed
                    tabs={tabbedTabs}
                    orientation="vertical"
                    tabPosition="left"
                    width={300}
                    showLabels={false}
                    corners
                    glow="subtle"
                  />
                </div>
              </HudCard>
            </div>
          </div>
        )}

        {/* Minimal Sidebar Demo */}
        {activeDemo === "minimal" && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-mono font-bold mb-2">Minimal Sidebar</h2>
              <p className="text-hud-text-secondary font-mono text-sm mb-4">
                Ultra-clean, distraction-free design with simple navigation and subtle interactions
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <HudCard title="With Icons" corners grid>
                <div className="h-[600px] relative">
                  <HudSidebarMinimal items={minimalItems} width={240} showIcons highlightActive />
                </div>
              </HudCard>

              <HudCard title="With Dividers" corners grid>
                <div className="h-[600px] relative">
                  <HudSidebarMinimal items={minimalItems} width={240} showIcons highlightActive dividers />
                </div>
              </HudCard>
            </div>
          </div>
        )}

        {/* Features Grid */}
        <div className="mt-12">
          <h2 className="text-2xl font-mono font-bold mb-6">Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { title: "Collapsible", desc: "Smooth collapse/expand animations" },
              { title: "Searchable", desc: "Built-in search functionality" },
              { title: "Nested Nav", desc: "Multi-level navigation support" },
              { title: "Badges", desc: "Status indicators and counters" },
              { title: "Responsive", desc: "Mobile-friendly behavior" },
              { title: "Accessible", desc: "ARIA labels and keyboard nav" },
              { title: "Customizable", desc: "Width, colors, and styles" },
              { title: "Modular", desc: "Add/remove sections easily" },
              { title: "Animated", desc: "Smooth transitions and effects" },
              { title: "Tree View", desc: "Hierarchical navigation" },
              { title: "Widgets", desc: "Live data and metrics" },
              { title: "Tabs", desc: "Multiple panel support" },
            ].map((feature, i) => (
              <div key={i} className="p-4 border-2 border-hud-border bg-hud-bg hud-corners">
                <div className="text-sm font-mono font-bold text-hud-accent mb-1">{feature.title}</div>
                <div className="text-xs font-mono text-hud-text-secondary">{feature.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
