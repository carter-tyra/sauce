"use client"

import { useState } from "react"
import { HudNavbar } from "@/registry/sauce/ui/hud-navbar"
import { HudSidebar } from "@/registry/sauce/ui/hud-sidebar"
import { HudDock } from "@/registry/sauce/ui/hud-dock"
import { HudBreadcrumb } from "@/registry/sauce/ui/hud-breadcrumb"
import { HudTabs } from "@/registry/sauce/ui/hud-tabs"
import { HudButton } from "@/registry/sauce/ui/hud-button"
import { HudContainer } from "@/registry/sauce/ui/hud-container"

export default function NavigationPage() {
  const [dockActive, setDockActive] = useState("home")

  return (
    <div className="min-h-screen bg-black">
      {/* Navbar Example */}
      <HudNavbar
        logo={
          <div className="text-xl font-mono text-hud-accent uppercase tracking-wider">
            HUD<span className="text-hud-text">SYS</span>
          </div>
        }
        items={[
          { label: "Dashboard", href: "#", active: true },
          { label: "Operations", href: "#" },
          { label: "Intel", href: "#" },
          { label: "Assets", href: "#" },
        ]}
        actions={
          <>
            <HudButton variant="outline" size="sm" className="text-[10px] font-mono uppercase">
              Settings
            </HudButton>
            <HudButton variant="outline" size="sm" className="text-[10px] font-mono uppercase">
              Deploy
            </HudButton>
          </>
        }
        corners
        glow
      />

      <div className="p-8 space-y-8">
        {/* Breadcrumb */}
        <HudContainer variant="default" label="Breadcrumb Navigation">
          <HudBreadcrumb
            breadcrumbs={[
              { label: "Home", href: "#" },
              { label: "Operations", href: "#" },
              { label: "Mission Alpha", href: "#" },
              { label: "Details" },
            ]}
          />
        </HudContainer>

        {/* Sidebar Example */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <HudContainer variant="panel" label="Collapsible Sidebar">
            <div className="h-[400px] flex">
              <HudSidebar
                header={<span className="text-sm font-mono text-hud-text uppercase">Navigation</span>}
                items={[
                  {
                    label: "Dashboard",
                    href: "#",
                    active: true,
                    icon: (
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <rect width="6" height="6" stroke="currentColor" strokeWidth="2" />
                        <rect x="10" width="6" height="6" stroke="currentColor" strokeWidth="2" />
                        <rect y="10" width="6" height="6" stroke="currentColor" strokeWidth="2" />
                        <rect x="10" y="10" width="6" height="6" stroke="currentColor" strokeWidth="2" />
                      </svg>
                    ),
                  },
                  {
                    label: "Operations",
                    href: "#",
                    icon: (
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="2" />
                        <path d="M8 2V8L12 12" stroke="currentColor" strokeWidth="2" />
                      </svg>
                    ),
                  },
                  {
                    label: "Intel",
                    href: "#",
                    icon: (
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M2 2L8 8L14 2" stroke="currentColor" strokeWidth="2" />
                        <path d="M2 8L8 14L14 8" stroke="currentColor" strokeWidth="2" />
                      </svg>
                    ),
                  },
                  {
                    label: "Assets",
                    href: "#",
                    icon: (
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <rect x="2" y="2" width="12" height="12" stroke="currentColor" strokeWidth="2" />
                        <path d="M6 6H10M6 10H10" stroke="currentColor" strokeWidth="2" />
                      </svg>
                    ),
                  },
                ]}
                footer={<div className="text-xs font-mono text-hud-text-secondary">v2.0.1</div>}
                collapsible
                corners
              />
              <div className="flex-1 p-4 border-2 border-hud-border border-l-0">
                <p className="text-sm font-mono text-hud-text-secondary">Main content area</p>
              </div>
            </div>
          </HudContainer>

          <HudContainer variant="tabbed" label="Fixed Sidebar">
            <div className="h-[400px] flex">
              <HudSidebar
                header={<span className="text-sm font-mono text-hud-text uppercase">Menu</span>}
                items={[
                  { label: "Overview", href: "#", active: true },
                  { label: "Analytics", href: "#" },
                  { label: "Reports", href: "#" },
                  { label: "Settings", href: "#" },
                ]}
                collapsible={false}
                corners
              />
              <div className="flex-1 p-4 border-2 border-hud-border border-l-0">
                <p className="text-sm font-mono text-hud-text-secondary">Content area</p>
              </div>
            </div>
          </HudContainer>
        </div>

        {/* Tabs */}
        <HudContainer variant="angular" label="Tabbed Navigation">
          <HudTabs
            tabs={[
              {
                label: "Overview",
                value: "overview",
                content: (
                  <div className="p-4 border-2 border-hud-border">
                    <h3 className="text-lg font-mono text-hud-text mb-2">Mission Overview</h3>
                    <p className="text-sm font-mono text-hud-text-secondary">
                      Current operational status and mission parameters. All systems nominal.
                    </p>
                  </div>
                ),
              },
              {
                label: "Intel",
                value: "intel",
                content: (
                  <div className="p-4 border-2 border-hud-border">
                    <h3 className="text-lg font-mono text-hud-text mb-2">Intelligence Data</h3>
                    <p className="text-sm font-mono text-hud-text-secondary">
                      Classified intelligence reports and field data analysis.
                    </p>
                  </div>
                ),
              },
              {
                label: "Assets",
                value: "assets",
                content: (
                  <div className="p-4 border-2 border-hud-border">
                    <h3 className="text-lg font-mono text-hud-text mb-2">Asset Management</h3>
                    <p className="text-sm font-mono text-hud-text-secondary">
                      Personnel, equipment, and resource allocation tracking.
                    </p>
                  </div>
                ),
              },
              {
                label: "Comms",
                value: "comms",
                content: (
                  <div className="p-4 border-2 border-hud-border">
                    <h3 className="text-lg font-mono text-hud-text mb-2">Communications</h3>
                    <p className="text-sm font-mono text-hud-text-secondary">
                      Secure communication channels and message logs.
                    </p>
                  </div>
                ),
              },
            ]}
            corners
            glow
          />
        </HudContainer>

        {/* Dock Examples */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <HudContainer variant="striped" label="Bottom Dock">
            <div className="h-[200px] relative border-2 border-hud-border">
              <p className="absolute top-4 left-4 text-sm font-mono text-hud-text-secondary">
                Dock positioned at bottom
              </p>
              <HudDock
                position="bottom"
                items={[
                  {
                    label: "Home",
                    icon: (
                      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                        <path d="M2 8L10 2L18 8V18H12V12H8V18H2V8Z" stroke="currentColor" strokeWidth="2" />
                      </svg>
                    ),
                    onClick: () => setDockActive("home"),
                    active: dockActive === "home",
                  },
                  {
                    label: "Search",
                    icon: (
                      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                        <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="2" />
                        <path d="M12 12L18 18" stroke="currentColor" strokeWidth="2" />
                      </svg>
                    ),
                    onClick: () => setDockActive("search"),
                    active: dockActive === "search",
                  },
                  {
                    label: "Settings",
                    icon: (
                      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                        <circle cx="10" cy="10" r="3" stroke="currentColor" strokeWidth="2" />
                        <path
                          d="M10 2V4M10 16V18M18 10H16M4 10H2M15.5 4.5L14 6M6 14L4.5 15.5M15.5 15.5L14 14M6 6L4.5 4.5"
                          stroke="currentColor"
                          strokeWidth="2"
                        />
                      </svg>
                    ),
                    onClick: () => setDockActive("settings"),
                    active: dockActive === "settings",
                  },
                  {
                    label: "Profile",
                    icon: (
                      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                        <circle cx="10" cy="7" r="4" stroke="currentColor" strokeWidth="2" />
                        <path d="M3 18C3 14 6 12 10 12C14 12 17 14 17 18" stroke="currentColor" strokeWidth="2" />
                      </svg>
                    ),
                    onClick: () => setDockActive("profile"),
                    active: dockActive === "profile",
                  },
                ]}
                corners
                glow
              />
            </div>
          </HudContainer>

          <HudContainer variant="accent" label="Left Dock">
            <div className="h-[200px] relative border-2 border-hud-border">
              <p className="absolute top-4 right-4 text-sm font-mono text-hud-text-secondary">Dock on left side</p>
              <HudDock
                position="left"
                items={[
                  {
                    label: "Dashboard",
                    icon: (
                      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                        <rect width="8" height="8" stroke="currentColor" strokeWidth="2" />
                        <rect x="12" width="8" height="8" stroke="currentColor" strokeWidth="2" />
                        <rect y="12" width="8" height="8" stroke="currentColor" strokeWidth="2" />
                      </svg>
                    ),
                    active: true,
                  },
                  {
                    label: "Messages",
                    icon: (
                      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                        <rect x="2" y="4" width="16" height="12" stroke="currentColor" strokeWidth="2" />
                        <path d="M2 4L10 10L18 4" stroke="currentColor" strokeWidth="2" />
                      </svg>
                    ),
                  },
                  {
                    label: "Notifications",
                    icon: (
                      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                        <path
                          d="M10 2C7 2 5 4 5 7V11L3 15H17L15 11V7C15 4 13 2 10 2Z"
                          stroke="currentColor"
                          strokeWidth="2"
                        />
                        <path
                          d="M8 15V16C8 17.1 8.9 18 10 18C11.1 18 12 17.1 12 16V15"
                          stroke="currentColor"
                          strokeWidth="2"
                        />
                      </svg>
                    ),
                  },
                ]}
                corners
                glow
              />
            </div>
          </HudContainer>

          <HudContainer variant="window" label="Right Dock">
            <div className="h-[200px] relative border-2 border-hud-border">
              <p className="absolute top-4 left-4 text-sm font-mono text-hud-text-secondary">Dock on right side</p>
              <HudDock
                position="right"
                items={[
                  {
                    label: "Files",
                    icon: (
                      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                        <path d="M4 2H12L16 6V18H4V2Z" stroke="currentColor" strokeWidth="2" />
                        <path d="M12 2V6H16" stroke="currentColor" strokeWidth="2" />
                      </svg>
                    ),
                  },
                  {
                    label: "Calendar",
                    icon: (
                      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                        <rect x="2" y="4" width="16" height="14" stroke="currentColor" strokeWidth="2" />
                        <path d="M2 8H18M6 2V6M14 2V6" stroke="currentColor" strokeWidth="2" />
                      </svg>
                    ),
                    active: true,
                  },
                  {
                    label: "Tasks",
                    icon: (
                      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                        <rect x="3" y="3" width="14" height="14" stroke="currentColor" strokeWidth="2" />
                        <path d="M7 10L9 12L13 8" stroke="currentColor" strokeWidth="2" />
                      </svg>
                    ),
                  },
                ]}
                corners
                glow
              />
            </div>
          </HudContainer>
        </div>
      </div>
    </div>
  )
}
