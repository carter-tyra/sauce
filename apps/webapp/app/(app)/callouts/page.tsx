"use client"

import { HudCallout } from "@/registry/sauce/ui/hud-callout"
import { Activity, Database, Zap, Shield, Cpu } from "lucide-react"

export default function CalloutsPage() {
  return (
    <div className="min-h-screen p-8 pt-[100px]">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-4xl text-primary/90 tracking-[-0.03em] font-mono">HUD CALLOUTS</h1>
          <p className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs">
            Futuristic interface callout components for annotations and labels
          </p>
        </div>

        {/* Line Callouts */}
        <section className="space-y-6">
          <h2 className="text-2xl text-primary/90 tracking-[-0.03em] font-mono">LINE CALLOUTS</h2>
          <div className="grid gap-8 p-8">
            <HudCallout variant="line" label="System Status" lineLength={120} />
            <HudCallout variant="line" label="Active Connection" sublabel="192.168.1.1" lineLength={150} />
            <HudCallout variant="line" label="Data Stream" lineStyle="dotted" lineLength={100} showNode={false} />
            <HudCallout variant="line" label="Network Node" lineStyle="dashed" lineLength={140} size="lg" />
          </div>
        </section>

        {/* Box Callouts */}
        <section className="space-y-6">
          <h2 className="text-2xl text-primary/90 tracking-[-0.03em] font-mono">BOX CALLOUTS</h2>
          <div className="flex flex-wrap gap-6 bg-black/50 border border-white/20 p-8">
            <HudCallout variant="box" label="Status" value="ONLINE" />
            <HudCallout
              variant="box"
              label="CPU Usage"
              value="47%"
              sublabel="8 cores active"
              icon={<Cpu className="w-4 h-4 text-foreground-secondary" />}
            />
            <HudCallout
              variant="box"
              label="Database"
              value="Connected"
              icon={<Database className="w-4 h-4 text-foreground-secondary" />}
              size="lg"
            />
            <HudCallout variant="box" label="Security" value="Active" icon={<Shield className="w-4 h-4" />} showGlow />
          </div>
        </section>

        {/* Banner Callouts */}
        <section className="space-y-6">
          <h2 className="text-2xl font-bold text-white font-mono">BANNER CALLOUTS</h2>
          <div className="space-y-4 bg-black/50 border border-white/20 p-8">
            <HudCallout variant="banner" label="System Alert" />
            <HudCallout variant="banner" label="Processing" value="73%" pattern="stripes" />
            <HudCallout variant="banner" label="Network Traffic" value="1.2 GB/s" size="lg" />
            <HudCallout variant="banner" label="Active Sessions" value="247" showGlow />
          </div>
        </section>

        {/* Data Panel Callouts */}
        <section className="space-y-6">
          <h2 className="text-2xl font-bold text-white font-mono">DATA PANEL CALLOUTS</h2>
          <div className="grid md:grid-cols-2 gap-6 bg-black/50 border border-white/20 p-8">
            <HudCallout variant="data" label="System Info" />
            <HudCallout variant="data" label="Network Stats" pattern="grid">
              <div>LATENCY: 12ms</div>
              <div>BANDWIDTH: 100 Mbps</div>
              <div>PACKETS: 1,247,893</div>
            </HudCallout>
            <HudCallout variant="data" label="Server Status" showGlow>
              <div>UPTIME: 99.9%</div>
              <div>REQUESTS: 2.4M</div>
              <div>ERRORS: 0.01%</div>
            </HudCallout>
            <HudCallout variant="data" label="Performance" pattern="grid">
              <div>CPU: 45%</div>
              <div>RAM: 8.2 GB</div>
              <div>DISK: 234 GB</div>
            </HudCallout>
          </div>
        </section>

        {/* Circular Callouts */}
        <section className="space-y-6">
          <h2 className="text-2xl font-bold text-white font-mono">CIRCULAR CALLOUTS</h2>
          <div className="grid md:grid-cols-2 gap-8 bg-black/50 border border-white/20 p-8">
            <HudCallout variant="circular" label="System Core" sublabel="Active" />
            <HudCallout variant="circular" label="Data Node" sublabel="Processing" pattern="stripes" />
            <HudCallout variant="circular" label="Network Hub" sublabel="Connected" showGlow />
            <HudCallout variant="circular" label="Security Zone" sublabel="Protected" pattern="stripes" size="lg" />
          </div>
        </section>

        {/* Progress Callouts */}
        <section className="space-y-6">
          <h2 className="text-2xl font-bold text-white font-mono">PROGRESS CALLOUTS</h2>
          <div className="space-y-6 bg-black/50 border border-white/20 p-8">
            <HudCallout variant="progress" label="Upload Progress" progress={45} />
            <HudCallout variant="progress" label="System Load" progress={73} showGlow />
            <HudCallout variant="progress" label="Memory Usage" progress={89} size="lg" />
            <HudCallout variant="progress" label="Network Capacity" progress={62} />
          </div>
        </section>

        {/* Pointer Callouts */}
        <section className="space-y-6">
          <h2 className="text-2xl font-bold text-white font-mono">POINTER CALLOUTS</h2>
          <div className="grid md:grid-cols-2 gap-12 bg-black/50 border border-white/20 p-8">
            <HudCallout variant="pointer" label="Target Point" position="right" lineLength={80} />
            <HudCallout variant="pointer" label="Reference Node" position="left" lineLength={100} lineStyle="dotted" />
            <HudCallout variant="pointer" label="Data Source" position="bottom" lineLength={60} />
            <HudCallout variant="pointer" label="Connection" position="top" lineLength={80} lineStyle="dashed" />
          </div>
        </section>

        {/* Interactive Demo */}
        <section className="space-y-6">
          <h2 className="text-2xl font-bold text-white font-mono">INTERACTIVE DEMO</h2>
          <div className="relative bg-black border border-white/20 p-12 min-h-[500px]">
            {/* Grid background */}
            <div
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage:
                  "linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)",
                backgroundSize: "40px 40px",
              }}
            />

            {/* Callouts positioned around the space */}
            <div className="absolute top-8 left-8">
              <HudCallout variant="line" label="System Node A" lineLength={100} />
            </div>

            <div className="absolute top-8 right-8">
              <HudCallout variant="box" label="Status" value="ACTIVE" icon={<Activity className="w-4 h-4" />} />
            </div>

            <div className="absolute top-1/2 left-1/4 -translate-y-1/2">
              <HudCallout variant="circular" label="Core System" pattern="stripes" />
            </div>

            <div className="absolute top-1/2 right-1/4 -translate-y-1/2">
              <HudCallout variant="banner" label="Processing" value="67%" pattern="stripes" />
            </div>

            <div className="absolute bottom-8 left-8">
              <HudCallout variant="data" label="Metrics" pattern="grid">
                <div>ACTIVE: 247</div>
                <div>PENDING: 12</div>
              </HudCallout>
            </div>

            <div className="absolute bottom-8 right-8">
              <HudCallout variant="pointer" label="Output Node" position="top" lineLength={60} />
            </div>

            {/* Center element */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
              <div className="w-32 h-32 border-2 border-white/40 rounded-full flex items-center justify-center">
                <Zap className="w-12 h-12 text-white" />
              </div>
            </div>
          </div>
        </section>

        {/* Installation */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-white font-mono">INSTALLATION</h2>
          <div className="bg-black border border-white/20 p-6 font-mono text-sm text-white/80">
            <div className="space-y-2">
              <div>npx sauceui add hud-callout</div>
              <div className="text-white/40">{"// or"}</div>
              <div>pnpm dlx sauceui add hud-callout</div>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
