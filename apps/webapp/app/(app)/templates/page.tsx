"use client"

import Link from "next/link"
import { HudContainer } from "@/registry/sauce/ui/hud-container"
import { HudBadge } from "@/registry/sauce/ui/hud-badge"
import { HudButton } from "@/registry/sauce/ui/hud-button"
import {
  Activity,
  TrendingUp,
  Users,
  Home,
  Code,
  Rocket,
  ArrowRight,
  Globe,
  AlertTriangle,
} from "lucide-react"

export default function TemplatesPage() {
  const templates = [
    {
      id: "system-monitor",
      title: "System Monitor Dashboard",
      description:
        "Real-time infrastructure monitoring with live metrics, server status, and performance charts. Perfect for DevOps teams and system administrators.",
      path: "/templates/system-monitor",
      category: "Infrastructure",
      features: [
        "Live CPU, Memory, Network metrics",
        "Server status table",
        "Real-time charts",
        "Alert system",
      ],
      icon: Activity,
      preview: "Monitor 342 active processes across 5 production servers",
    },
    {
      id: "trading",
      title: "Trading Terminal",
      description:
        "Professional trading dashboard with real-time market data, order book, and chart analysis. Built for financial and crypto trading platforms.",
      path: "/templates/trading",
      category: "Financial",
      features: [
        "Live price charts",
        "Order book depth",
        "Trade execution",
        "Portfolio tracking",
      ],
      icon: TrendingUp,
      preview: "Track BTC/USD at $64,234 with 28.4B volume",
    },
    {
      id: "analytics",
      title: "Analytics Dashboard",
      description:
        "Comprehensive business intelligence dashboard with revenue tracking, conversion funnels, and traffic analytics. Ideal for SaaS and e-commerce.",
      path: "/templates/analytics",
      category: "Business Intelligence",
      features: [
        "Revenue & order trends",
        "Conversion funnel",
        "Traffic sources",
        "Top products",
      ],
      icon: TrendingUp,
      preview: "$284,532 revenue with 12,847 active users",
    },
    {
      id: "admin",
      title: "Admin Control Panel",
      description:
        "Complete admin panel for user management, system configuration, and activity monitoring. Essential for any multi-user application.",
      path: "/templates/admin",
      category: "Administration",
      features: [
        "User management table",
        "Role-based access",
        "Activity feed",
        "Quick actions",
      ],
      icon: Users,
      preview: "Manage 2,847 users across multiple roles",
    },
    {
      id: "iot",
      title: "IoT Control Center",
      description:
        "Smart home and IoT device dashboard with environmental monitoring, device control, and automation. Perfect for smart building applications.",
      path: "/templates/iot",
      category: "Internet of Things",
      features: [
        "Device status grid",
        "Environmental metrics",
        "Room management",
        "Alert monitoring",
      ],
      icon: Home,
      preview: "Control 24 devices across 4 rooms",
    },
    {
      id: "api-docs",
      title: "API Documentation",
      description:
        "Professional API documentation template with interactive examples, endpoint reference, and code snippets in multiple languages.",
      path: "/templates/api-docs",
      category: "Developer Tools",
      features: [
        "Endpoint reference",
        "Code examples",
        "Interactive testing",
        "Status codes",
      ],
      icon: Code,
      preview: "RESTful API v1.0 with user endpoints",
    },
    {
      id: "anomaly-detection",
      title: "Anomaly Detection Dashboard",
      description:
        "Award-winning global threat monitoring dashboard with 3D globe visualization, real-time anomaly tracking, and regional analysis. Built for security operations and threat intelligence.",
      path: "/templates/anomaly-detection",
      category: "Security & Threat Detection",
      features: [
        "3D globe visualization",
        "Real-time anomaly feed",
        "Frequency spectrum analyzer",
        "Regional detection zones",
      ],
      icon: Globe,
      preview: "Track 299 detections across 6 continents",
    },
  ]

  return (
    <div className="min-h-screen bg-background p-8">
      {/* Hero Section */}
      <div className="mb-12">
        <div className="mb-4 inline-flex items-center gap-2 border border-foreground/20 px-4 py-2">
          <Rocket className="h-4 w-4 text-foreground/60" />
          <span className="font-mono text-xs uppercase tracking-wider text-foreground/60">
            Production-Ready Templates
          </span>
        </div>
        <h1 className="mb-4 font-mono text-5xl font-bold uppercase tracking-wider text-foreground">
          Dashboard Templates
        </h1>
        <p className="max-w-3xl font-mono text-lg text-foreground/80">
          Full-featured dashboard templates built with our HUD/FUI component system. Each template
          is production-ready, fully responsive, and designed for high-density data applications.
        </p>
      </div>

      {/* Stats */}
      <div className="mb-12 grid gap-6 md:grid-cols-4">
        <HudContainer variant="panel" className="p-6">
          <div className="mb-2 text-3xl font-bold text-foreground">7</div>
          <div className="font-mono text-xs uppercase tracking-wider text-foreground/60">
            Templates
          </div>
        </HudContainer>
        <HudContainer variant="panel" className="p-6">
          <div className="mb-2 text-3xl font-bold text-foreground">50+</div>
          <div className="font-mono text-xs uppercase tracking-wider text-foreground/60">
            Components
          </div>
        </HudContainer>
        <HudContainer variant="panel" className="p-6">
          <div className="mb-2 text-3xl font-bold text-foreground">100%</div>
          <div className="font-mono text-xs uppercase tracking-wider text-foreground/60">
            Customizable
          </div>
        </HudContainer>
        <HudContainer variant="panel" className="p-6">
          <div className="mb-2 text-3xl font-bold text-foreground">TypeScript</div>
          <div className="font-mono text-xs uppercase tracking-wider text-foreground/60">
            Fully Typed
          </div>
        </HudContainer>
      </div>

      {/* Templates Grid */}
      <div className="grid gap-8 lg:grid-cols-2">
        {templates.map((template) => (
          <HudContainer key={template.id} variant="notched" className="group overflow-hidden">
            <div className="p-6">
              {/* Header */}
              <div className="mb-4 flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="rounded-full border border-foreground/20 p-3">
                    <template.icon className="h-6 w-6 text-foreground/80" />
                  </div>
                  <div>
                    <h3 className="font-mono text-xl font-bold uppercase tracking-wider text-foreground">
                      {template.title}
                    </h3>
                    <HudBadge variant="outline" className="mt-1">
                      {template.category}
                    </HudBadge>
                  </div>
                </div>
              </div>

              {/* Description */}
              <p className="mb-4 font-mono text-sm text-foreground/80">{template.description}</p>

              {/* Preview Info */}
              <div className="mb-4 rounded border border-foreground/10 bg-foreground/5 p-3">
                <div className="font-mono text-xs text-foreground/60">{template.preview}</div>
              </div>

              {/* Features */}
              <div className="mb-6">
                <div className="mb-3 font-mono text-xs font-bold uppercase tracking-wider text-foreground/60">
                  Key Features
                </div>
                <div className="grid gap-2 sm:grid-cols-2">
                  {template.features.map((feature, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-2 font-mono text-xs text-foreground/80"
                    >
                      <div className="h-1 w-1 rounded-full bg-foreground/60" />
                      {feature}
                    </div>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3">
                <Link href={template.path} className="flex-1">
                  <HudButton
                    variant="default"
                    className="w-full"
                    corners="all"
                  >
                    View Template
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </HudButton>
                </Link>
                <HudButton
                  variant="outline"
                  corners="all"
                  onClick={() =>
                    navigator.clipboard.writeText(
                      `import { ${template.id.split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join("")} } from "@/registry/sauce/blocks"`
                    )
                  }
                >
                  Copy Import
                </HudButton>
              </div>
            </div>

            {/* Hover Effect */}
            <div className="h-1 w-full bg-foreground/10 transition-all group-hover:bg-foreground/40" />
          </HudContainer>
        ))}
      </div>

      {/* Usage Section */}
      <div className="mt-16">
        <HudContainer variant="angular" className="p-8">
          <div className="mb-6">
            <h2 className="mb-2 font-mono text-2xl font-bold uppercase tracking-wider text-foreground">
              How to Use Templates
            </h2>
            <p className="font-mono text-sm text-foreground/60">
              Get started with any template in minutes
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <div className="border border-foreground/20 bg-foreground/5 p-6">
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-foreground/20 font-mono text-xl font-bold text-foreground">
                1
              </div>
              <h3 className="mb-2 font-mono text-sm font-bold uppercase tracking-wider text-foreground">
                Import Template
              </h3>
              <p className="font-mono text-xs text-foreground/80">
                Copy the import statement and add the template component to your page.
              </p>
            </div>

            <div className="border border-foreground/20 bg-foreground/5 p-6">
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-foreground/20 font-mono text-xl font-bold text-foreground">
                2
              </div>
              <h3 className="mb-2 font-mono text-sm font-bold uppercase tracking-wider text-foreground">
                Customize Data
              </h3>
              <p className="font-mono text-xs text-foreground/80">
                Connect your API endpoints and replace placeholder data with live information.
              </p>
            </div>

            <div className="border border-foreground/20 bg-foreground/5 p-6">
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-foreground/20 font-mono text-xl font-bold text-foreground">
                3
              </div>
              <h3 className="mb-2 font-mono text-sm font-bold uppercase tracking-wider text-foreground">
                Deploy Production
              </h3>
              <p className="font-mono text-xs text-foreground/80">
                All templates are production-ready with TypeScript types and responsive design.
              </p>
            </div>
          </div>
        </HudContainer>
      </div>
    </div>
  )
}

