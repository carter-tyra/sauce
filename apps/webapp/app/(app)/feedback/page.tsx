"use client"

import { useMemo, useState } from "react"
import { AlertTriangle, Cpu, Radio, Radar } from "lucide-react"

import { HudAlert } from "@/registry/sauce/ui/hud-alert"
import { HudNotification } from "@/registry/sauce/ui/hud-notification"
import { HudSkeleton, HudSkeletonCard, HudSkeletonCircle, HudSkeletonText } from "@/registry/sauce/ui/hud-skeleton"
import { HudButton } from "@/registry/sauce/ui/hud-button"
import { HudBadge } from "@/registry/sauce/ui/hud-badge"

const alertBlueprint = [
  {
    id: "system-update",
    variant: "default" as const,
    channel: "BRDCST · A0",
    code: "SYS-14",
    title: "System Update",
    description: "Baseline packages recalibrated. Refresh to sync the latest protocol set.",
  },
  {
    id: "info-briefing",
    variant: "info" as const,
    channel: "DATA · LZ",
    code: "INFO-09",
    title: "Knowledge Packet",
    description: "Briefing dossiers augmented with new spectral readings.",
  },
  {
    id: "success-operation",
    variant: "success" as const,
    channel: "SYNC · Q1",
    code: "STATUS-OK",
    title: "Sequence Complete",
    description: "All automation checkpoints confirmed. No anomalies detected.",
  },
  {
    id: "warning-anomaly",
    variant: "warning" as const,
    channel: "OVERRIDE · Y2",
    code: "WARN-47",
    title: "Signal Drift",
    description: "Telemetry from Sector Grid-7 exhibits latency spikes. Review live metrics.",
  },
  {
    id: "error-link",
    variant: "error" as const,
    channel: "FALLBACK · R5",
    code: "ERR-503",
    title: "Link Disconnected",
    description: "Secure uplink lost. Attempt re-authentication with backup credentials.",
  },
  {
    id: "custom-icon",
    variant: "warning" as const,
    channel: "MANUAL · Z3",
    code: "CUST-88",
    title: "Custom Icon",
    description: "This alert swaps the default glyph for a bespoke warning marker.",
    icon: <AlertTriangle className="h-5 w-5" />,
  },
]

export default function FeedbackPage() {
  const [showNotification, setShowNotification] = useState(false)

  const pulseFeed = useMemo(
    () => [
      { id: "feed-1", label: "Delta Buffer", value: "Stable", tone: "hud" as const },
      { id: "feed-2", label: "Packet Loss", value: "0.02%", tone: "warning" as const },
      { id: "feed-3", label: "Response Time", value: "132ms", tone: "secondary" as const },
      { id: "feed-4", label: "Active Nodes", value: "24", tone: "success" as const },
    ],
    [],
  )

  return (
    <div className="relative min-h-screen overflow-hidden bg-black text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,#ffffff10,transparent_55%)] opacity-80" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[length:32px_32px] opacity-[0.35]" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[length:18px_18px] mix-blend-screen" />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-6xl flex-col gap-16 px-6 py-16">
        <header className="max-w-3xl space-y-6">
          <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-[0.35em] text-white/60">
            <HudBadge variant="hud" className="border border-white/20 bg-white/10 px-3 py-1 text-[10px] tracking-[0.4em]">
              Interface // Feedback
            </HudBadge>
            <span className="hidden sm:inline text-white/30">Real-time response layer</span>
          </div>
          <div className="space-y-3">
            <h1 className="text-4xl font-brut-bold uppercase tracking-[-0.04em] text-white">Feedback Components</h1>
            <p className="max-w-2xl text-xs font-mono uppercase tracking-[-0.03em] text-white/60">
              A curated set of alerts, notifications, and skeleton loaders designed for monochrome control rooms and
              high-fidelity dashboards.
            </p>
          </div>
        </header>

        <section className="relative overflow-hidden rounded-lg border border-white/15 bg-black/70 p-8 shadow-[0_0_60px_rgba(15,15,15,0.55)] backdrop-blur">
          <AccentFrame />
          <div className="relative z-10 flex flex-col gap-6">
            <header className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div>
                <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-[0.35em] text-white/50">
                  <Radar className="h-4 w-4 text-white/40" />
                  Alert Matrix
                </div>
                <h2 className="text-2xl font-mono uppercase tracking-[-0.04em] text-white">HudAlert Gallery</h2>
              </div>
              <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.35em] text-white/40">
                <span>6 Presets</span>
                <span className="h-px w-8 bg-white/20" />
                <span>Adaptive Glow</span>
              </div>
            </header>

            <div className="grid gap-5 md:grid-cols-2">
              {alertBlueprint.map((alert) => (
                <div
                  key={alert.id}
                  className="group relative overflow-hidden rounded-md border border-white/10 bg-black/40 p-4 shadow-[0_0_40px_rgba(0,0,0,0.45)] transition-all duration-300 hover:border-white/25 hover:shadow-[0_0_50px_rgba(255,255,255,0.12)]"
                >
                  <div className="pointer-events-none absolute inset-0 border border-white/5" />
                  <div className="mb-3 flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.35em] text-white/50">
                    <span>{alert.channel}</span>
                    <HudBadge variant="hud" className="border border-white/10 bg-white/10 px-2 py-0 text-[10px]">
                      {alert.code}
                    </HudBadge>
                  </div>
                  <HudAlert
                    variant={alert.variant}
                    title={alert.title}
                    description={alert.description}
                    icon={alert.icon}
                    glow="subtle"
                    className="border-white/25 bg-gradient-to-br from-white/[0.06] via-black/40 to-black/80 backdrop-blur"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden rounded-lg border border-white/15 bg-black/70 p-8 shadow-[0_0_60px_rgba(15,15,15,0.55)] backdrop-blur">
          <AccentFrame />
          <div className="relative z-10 grid gap-10 lg:grid-cols-[320px_1fr]">
            <div className="space-y-6">
              <div className="space-y-2">
                <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-[0.35em] text-white/50">
                  <Radio className="h-4 w-4 text-white/40" />
                  Notification Relay
                </div>
                <h2 className="text-2xl font-mono uppercase tracking-[-0.04em] text-white">HudNotification Studio</h2>
                <p className="text-xs font-sans uppercase tracking-[0.3em] text-white/60">
                  Trigger toast messages with cinematic glows and retained monochrome contrast. Click to broadcast a live
                  signal.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 text-[10px] font-mono uppercase tracking-[0.35em] text-white/40">
                <HudBadge variant="hud" className="border border-white/15 bg-white/10 px-3 py-0.5 text-[10px]">
                  Positions: 6
                </HudBadge>
                <HudBadge variant="hud" className="border border-white/15 bg-white/10 px-3 py-0.5 text-[10px]">
                  Auto-dismiss
                </HudBadge>
                <HudBadge variant="hud" className="border border-white/15 bg-white/10 px-3 py-0.5 text-[10px]">
                  Glow Layer
                </HudBadge>
              </div>

              <HudButton
                variant="hud"
                corners="all"
                onClick={() => setShowNotification(true)}
                className="w-full justify-center border-white/30 bg-white/10 py-3 text-xs tracking-[0.4em] hover:border-white hover:bg-white/20"
              >
                Emit Notification Packet
              </HudButton>

              <div className="space-y-3 rounded-md border border-white/10 bg-black/50 p-4">
                <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.35em] text-white/40">
                  <span>Signal Monitor</span>
                  <span className="flex items-center gap-2">
                    <span className="h-1.5 w-12 rounded-full bg-gradient-to-r from-white/10 via-white/60 to-white/10" />
                    Live
                  </span>
                </div>

                <div className="grid gap-2">
                  {pulseFeed.map((pulse) => (
                    <div
                      key={pulse.id}
                      className="flex items-center justify-between rounded-sm border border-white/10 bg-black/40 px-3 py-2 text-[11px] font-mono uppercase tracking-[0.35em] text-white/60"
                    >
                      <span>{pulse.label}</span>
                      <HudBadge variant={pulse.tone} className="px-2 py-0 text-[10px]">
                        {pulse.value}
                      </HudBadge>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="relative rounded-md border border-white/10 bg-black/60 p-6 shadow-[0_0_45px_rgba(0,0,0,0.45)]">
              <div className="pointer-events-none absolute inset-x-6 top-6 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />
              <div className="pointer-events-none absolute inset-y-6 left-6 w-px bg-gradient-to-b from-transparent via-white/20 to-transparent" />
              <div className="pointer-events-none absolute inset-y-6 right-6 w-px bg-gradient-to-b from-transparent via-white/20 to-transparent" />

              <div className="grid h-full place-items-center text-center text-xs font-mono uppercase tracking-[0.35em] text-white/40">
                <span className="flex flex-col gap-2">
                  <Cpu className="mx-auto h-6 w-6 text-white/30" />
                  Awaiting Signal
                </span>
              </div>

              {showNotification && (
                <HudNotification
                  variant="success"
                  position="top-right"
                  title="Transmission Routed"
                  description="Notification packet relayed successfully."
                  duration={4500}
                  onClose={() => setShowNotification(false)}
                />
              )}
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden rounded-lg border border-white/15 bg-black/70 p-8 shadow-[0_0_60px_rgba(15,15,15,0.55)] backdrop-blur">
          <AccentFrame />
          <div className="relative z-10 flex flex-col gap-8">
            <header className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div>
                <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-[0.35em] text-white/50">
                  <AlertTriangle className="h-4 w-4 text-white/40" />
                  Loading Fabric
                </div>
                <h2 className="text-2xl font-mono uppercase tracking-[-0.04em] text-white">HudSkeleton Modes</h2>
              </div>
              <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.35em] text-white/40">
                <HudBadge variant="hud" className="border border-white/15 bg-white/10 px-3 py-0.5 text-[10px]">
                  Default
                </HudBadge>
                <HudBadge variant="hud" className="border border-white/15 bg-white/10 px-3 py-0.5 text-[10px]">
                  Shimmer
                </HudBadge>
                <HudBadge variant="hud" className="border border-white/15 bg-white/10 px-3 py-0.5 text-[10px]">
                  Scanline
                </HudBadge>
              </div>
            </header>

            <div className="grid gap-8 lg:grid-cols-[360px_1fr]">
              <div className="space-y-6">
                <div className="rounded-md border border-white/10 bg-black/50 p-4">
                  <span className="text-[10px] font-mono uppercase tracking-[0.35em] text-white/40">Text signatures</span>
                  <div className="mt-3 space-y-2">
                    <HudSkeletonText variant="default" className="h-4 w-full" />
                    <HudSkeletonText variant="shimmer" className="h-4 w-3/4" />
                    <HudSkeletonText variant="scanline" className="h-4 w-1/2" />
                  </div>
                </div>

                <div className="rounded-md border border-white/10 bg-black/50 p-4">
                  <span className="text-[10px] font-mono uppercase tracking-[0.35em] text-white/40">Orbital nodes</span>
                  <div className="mt-4 flex items-center gap-4">
                    <HudSkeletonCircle variant="default" width={56} height={56} />
                    <HudSkeletonCircle variant="shimmer" width={56} height={56} />
                    <HudSkeletonCircle variant="scanline" width={56} height={56} />
                  </div>
                </div>

                <div className="rounded-md border border-white/10 bg-black/50 p-4">
                  <span className="text-[10px] font-mono uppercase tracking-[0.35em] text-white/40">Card lattice</span>
                  <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <HudSkeletonCard />
                    <HudSkeletonCard />
                    <HudSkeletonCard />
                    <HudSkeletonCard />
                  </div>
                </div>
              </div>

              <div className="relative overflow-hidden rounded-md border border-white/10 bg-black/60 p-6 shadow-[0_0_45px_rgba(0,0,0,0.45)]">
                <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(transparent,rgba(255,255,255,0.05)_50%,transparent)] opacity-50" />
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_60%)]" />
                <div className="pointer-events-none absolute inset-x-10 top-10 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />
                <div className="pointer-events-none absolute inset-y-10 left-10 w-px bg-gradient-to-b from-transparent via-white/20 to-transparent" />
                <div className="pointer-events-none absolute inset-y-10 right-10 w-px bg-gradient-to-b from-transparent via-white/20 to-transparent" />

                <div className="relative z-10 space-y-4">
                  <div className="text-xs font-mono uppercase tracking-[0.35em] text-white/40">Blueprint Canvas</div>
                  <HudSkeleton variant="shimmer" corners="all" width="100%" height={220} />
                  <div className="grid gap-3 text-[11px] font-mono uppercase tracking-[0.35em] text-white/40 sm:grid-cols-2">
                    <div className="rounded-sm border border-white/10 bg-black/40 px-3 py-2">
                      <span>Scanline</span>
                      <div className="mt-2 h-2 w-full bg-gradient-to-r from-white/10 via-white/50 to-white/10" />
                    </div>
                    <div className="rounded-sm border border-white/10 bg-black/40 px-3 py-2">
                      <span>Shimmer</span>
                      <div className="mt-2 h-2 w-full bg-gradient-to-r from-white/20 via-white/70 to-white/20" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

const AccentFrame = () => (
  <div className="pointer-events-none absolute inset-0">
    <div className="absolute inset-x-8 top-4 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />
    <div className="absolute inset-x-8 bottom-4 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />
    <div className="absolute inset-y-8 left-4 w-px bg-gradient-to-b from-transparent via-white/20 to-transparent" />
    <div className="absolute inset-y-8 right-4 w-px bg-gradient-to-b from-transparent via-white/20 to-transparent" />
  </div>
)
