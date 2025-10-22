import Link from "next/link"
import { ArrowRight, CircuitBoard, Command, Cpu, Database, Gauge, Globe, Layers, Satellite, Sparkles, TerminalSquare } from "lucide-react"

import { HudBadge } from "@/registry/sauce/ui/hud-badge"
import { HudButton } from "@/registry/sauce/ui/hud-button"
import { HudCard, HudCardContent, HudCardDescription, HudCardFooter, HudCardHeader, HudCardTitle } from "@/registry/sauce/ui/hud-card"
import { HudComparePanel } from "@/registry/sauce/ui/hud-compare-panel"
import { HudCryptoCard } from "@/registry/sauce/ui/hud-crypto-card"
import { HudLogViewer } from "@/registry/sauce/ui/hud-log-viewer"
import { HudOrderBook } from "@/registry/sauce/ui/hud-order-book"
import { HudPriceTicker } from "@/registry/sauce/ui/hud-price-ticker"
import { HudSparkline } from "@/registry/sauce/ui/hud-sparkline"
import { HudStatCard } from "@/registry/sauce/ui/hud-stat-card"
import { HudTabs } from "@/registry/sauce/ui/hud-tabs"
import { HudTerminal, type TerminalLine } from "@/registry/sauce/ui/hud-terminal"
import { HudWatchlist } from "@/registry/sauce/ui/hud-watchlist"
import { HudAiStatus } from "@/registry/sauce/ui/hud-ai-status"
import { HudAiThinking } from "@/registry/sauce/ui/hud-ai-thinking"
import { HudAiStreamingText } from "@/registry/sauce/ui/hud-ai-streaming-text"
import { HudAlert } from "@/registry/sauce/ui/hud-alert"
import { type LogLevel } from "@/registry/sauce/ui/hud-log-viewer"
import { HudTarget } from "@/registry/sauce/ui/hud-target"

const HERO_TERMINAL_LINES: TerminalLine[] = [
  { type: "output", content: "// SauceUI registry uplink", timestamp: "13:00:01" },
  { type: "output", content: "Initializing monochrome surface...", timestamp: "13:00:02" },
  { type: "success", content: "✓ Components synced (70)", timestamp: "13:00:03" },
  { type: "success", content: "✓ Blocks calibrated (12)", timestamp: "13:00:03" },
  { type: "output", content: "Launch command ready.", timestamp: "13:00:04" },
]

const HERO_SPARKLINE_DATA = [24, 26, 28, 31, 29, 33, 38, 42, 41, 44, 47, 54, 58, 63]

const SYSTEM_METRICS = [
  {
    label: "Registry Depth",
    value: "70 Components",
    change: { value: 12, trend: "up" as const },
    icon: <Layers className="h-4 w-4" />,
  },
  {
    label: "Blocks Online",
    value: "18 Panels",
    change: { value: 6, trend: "up" as const },
    icon: <CircuitBoard className="h-4 w-4" />,
  },
  {
    label: "Bundle Size",
    value: "0 Dependencies",
    change: { value: 0, trend: "neutral" as const },
    icon: <Gauge className="h-4 w-4" />,
  },
  {
    label: "Latency",
    value: "12 ms",
    change: { value: -4, trend: "down" as const },
    icon: <Satellite className="h-4 w-4" />,
  },
]

const SPARKLINE_DATA = [14, 16, 15, 20, 26, 22, 25, 28, 32, 30, 34, 38, 43]

const LOG_ENTRIES = [
  {
    id: "log-1",
    timestamp: "13:05:22",
    level: "info" as LogLevel,
    message: "Registry sync completed",
    metadata: "components/index.ts",
  },
  {
    id: "log-2",
    timestamp: "13:05:24",
    level: "success" as LogLevel,
    message: "Generated perimeter styles",
    metadata: "lib/theme.ts",
  },
  {
    id: "log-3",
    timestamp: "13:05:31",
    level: "info" as LogLevel,
    message: "Published monochrome bundle",
    metadata: "deploy@edge",
  },
  {
    id: "log-4",
    timestamp: "13:05:36",
    level: "warn" as LogLevel,
    message: "Audit: add integration tests",
  },
]

const CRYPTO_CARD_DATA = {
  symbol: "ETH",
  name: "Ether",
  price: 3285.56,
  change: 24.32,
  changePercent: 3.42,
  volume: 540000000,
  marketCap: 394000000000,
  sparklineData: [3100, 3125, 3150, 3200, 3235, 3250, 3264, 3290, 3285],
}

const WATCHLIST_ITEMS = [
  {
    id: "btc",
    symbol: "BTC",
    name: "Bitcoin",
    price: 48234.12,
    change: 354.23,
    changePercent: 0.74,
    volume: 780000000,
    isFavorite: true,
  },
  {
    id: "sol",
    symbol: "SOL",
    name: "Solana",
    price: 148.91,
    change: -2.54,
    changePercent: -1.68,
    volume: 120000000,
  },
  {
    id: "arb",
    symbol: "ARB",
    name: "Arbitrum",
    price: 1.32,
    change: 0.12,
    changePercent: 9.84,
    volume: 42000000,
  },
]

const TICKER_ITEMS = [
  { symbol: "ETH", name: "Ether", price: 3285.56, change: 24.32, changePercent: 3.42 },
  { symbol: "BTC", name: "Bitcoin", price: 48234.12, change: -145.12, changePercent: -0.30 },
  { symbol: "SOL", name: "Solana", price: 148.91, change: -2.54, changePercent: -1.68 },
  { symbol: "ARB", name: "Arbitrum", price: 1.32, change: 0.12, changePercent: 9.84 },
]

const ORDER_BOOK_BIDS = [
  { price: 3285.1, amount: 1.23, total: 1.23 },
  { price: 3284.8, amount: 2.14, total: 3.37 },
  { price: 3284.3, amount: 0.95, total: 4.32 },
  { price: 3283.7, amount: 1.76, total: 6.08 },
]

const ORDER_BOOK_ASKS = [
  { price: 3286.2, amount: 1.12, total: 1.12 },
  { price: 3286.6, amount: 1.54, total: 2.66 },
  { price: 3287.3, amount: 0.88, total: 3.54 },
  { price: 3288.1, amount: 1.42, total: 4.96 },
]

const COMPARE_LEFT = {
  title: "Build Surface",
  subtitle: "Next.js + React 19",
  value: "Zero Dependencies",
  badges: [
    { label: "Tailwind v4", variant: "hud" as const },
    { label: "Framer Motion", variant: "outline" as const },
  ],
  description: "Instant importable components with monochrome styling primitives and animated HUD utilities.",
}

const COMPARE_RIGHT = {
  title: "Integrate Anywhere",
  subtitle: "Storybook / v0 / Figma",
  value: "Design Parity",
  badges: [
    { label: "Tokens Synced", variant: "hud" as const },
    { label: "Dark-first", variant: "outline" as const },
  ],
  description: "Export code, tokens, and examples across design tools without losing the HUD aesthetic.",
}

const COMPARE_METRICS = [
  { id: "cmp-1", label: "Setup", left: "npx sauce/init", right: "Import kit" },
  { id: "cmp-2", label: "Custom Themes", left: "OKLCH palette", right: "Figma Tokens" },
  { id: "cmp-3", label: "Animations", left: "Framer-ready", right: "Storybook presets" },
]

const CALL_TO_ACTIONS = [
  {
    title: "Explore Components",
    href: "/registry",
    description: "Dive into 70+ HUD building blocks with live previews and source code snippets.",
    icon: <Layers className="h-5 w-5" />,
  },
  {
    title: "Read the Playbook",
    href: "/docs",
    description: "Follow the mission brief for installing SauceUI across projects and teams.",
    icon: <Command className="h-5 w-5" />,
  },
  {
    title: "Launch the CLI",
    href: "https://github.com",
    description: "Spin up a monochromatic workspace with a single terminal command.",
    icon: <TerminalSquare className="h-5 w-5" />,
  },
]

const CASE_LOG_ENTRIES = [
  {
    id: "case-2m-446",
    date: "12/08/2074",
    title: "Case Log 2M-446: Solar Relay Optimization",
    href: "#",
  },
  {
    id: "case-7s-336",
    date: "01/26/2075",
    title: "Case Log 7S-336: Malfunction Analysis of Harvest Units",
    href: "#",
  },
  {
    id: "incident-2x-112",
    date: "01/01/2075",
    title: "Incidence Report 2X-112: Station Uproar",
    href: "#",
  },
  {
    id: "case-6w-421",
    date: "12/08/2074",
    title: "Case Log 6W-421: Resolving Power Surge Incidents in Subsystems",
    href: "#",
  },
  {
    id: "case-2z-115",
    date: "09/30/2074",
    title: "Case Log 2Z-115: Cybersecurity Breach Detection",
    href: "#",
  },
  {
    id: "maintenance-7y-246",
    date: "08/14/2074",
    title: "Maintenance Report 7Y-246: Optimal Efficiency of ES Cells",
    href: "#",
  },
]

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden text-foreground-secondary">
      <div className="pointer-events-none absolute inset-0 z-[1000]" aria-hidden>
        <div className="fixed inset-0 p-8 z-[1000]">
          <img
            src="/svg-patterns/frame.svg"
            alt=""
            className="fixed h-screen w-screen object-cover z-[1002]"
          />
        </div>
        {/* <div className="fixed inset-0 opacity-5">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(transparent 95%, rgba(255,255,255,0.08) 95%), linear-gradient(90deg, transparent 95%, rgba(255,255,255,0.08) 95%)",
              backgroundSize: "60px 60px",
            }}
          />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.08),transparent_55%)]" />
        </div> */}
        <HudTarget />
        <HudTarget />
        <HudTarget />
      </div>

      <main className="relative z-10 space-y-24 pb-32">

        <section className="relative px-6 pt-28">
          <div className="flex items-center justify-center gap-3 w-full">
                <HudBadge variant="default" className="tracking-[-0.03em] text-[10px] uppercase font-mono py-1 px-2 border-white/20">
                  Signal // Established
                </HudBadge>
                <HudBadge variant="outline" className="tracking-[-0.03em] text-[10px] uppercase font-mono py-1 px-2 border-white/20">
                  SauceUI v1.2
                </HudBadge>
              </div>
          <div className="flex items-center justify-center gap-3 w-full">
            <h1 className="text-4xl md:text-[12rem] font-rubik-wet-paint uppercase leading-[1.05] tracking-[-0.03em]">
              SauceUI
            </h1>
          </div>

          <div className="max-w-7xl mx-auto grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">

            <div className="space-y-8">

              <div className="space-y-4">
                {/* <h1 className="text-4xl md:text-6xl font-rubik-wet-paint uppercase leading-[1.05] tracking-[-0.03em]">
                  SauceUI
                </h1> */}
                <p className="max-w-2xl text-white/60 font-mono text-xs uppercase tracking-[-0.03em] leading-relaxed">
                  SauceUI is a tactical registry of React 19 components, Tailwind v4 tokens, and HUD-grade motion presets.
                  Deploy in seconds, customize infinitely, and keep the interface cold and focused.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <HudButton asChild variant="default" className="px-6 tracking-[-0.03em]">
                  <Link href="/registry" className="flex items-center gap-2 tracking-[-0.03em]">
                    Browse Registry <ArrowRight className="h-4 w-4" />
                  </Link>
                </HudButton>
                <HudButton asChild variant="outline" className="px-6 tracking-[-0.03em]">
                  <Link href="/docs" className="flex items-center gap-2 tracking-[-0.03em]">
                    View Docs <ArrowRight className="h-4 w-4" />
                  </Link>
                </HudButton>
                <HudBadge variant="outline" className="tracking-[-0.03em] text-[10px] uppercase font-mono py-1 px-2 border-white/20">
                  React 19 // Tailwind v4 // Next 15
                </HudBadge>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {SYSTEM_METRICS.map((metric) => (
                  <HudStatCard key={metric.label} label={metric.label} value={metric.value.toString()} icon={metric.icon} glow />
                ))}
              </div>
            </div>

            <HudCard className="border">
              <HudCardHeader className="border-white/10">
                <HudCardTitle className="flex items-center gap-2 text-sm uppercase tracking-[-0.03em] text-white/80 font-mono">
                  <Cpu className="h-4 w-4 text-hud-accent" />
                  Registry Telemetry
                </HudCardTitle>
                <HudCardDescription className="text-[10px] uppercase tracking-[-0.03em] text-white/60 font-mono">
                  Live boot sequence
                </HudCardDescription>
              </HudCardHeader>
              <HudCardContent className="space-y-6">
                <HudTerminal lines={HERO_TERMINAL_LINES} prompt="sauce@registry:~$" className="h-[240px]" showTimestamp />
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs font-mono uppercase tracking-[-0.03em] text-white/50">
                    <span>Signal Strength</span>
                    <span>+18%</span>
                  </div>
                  <HudSparkline data={HERO_SPARKLINE_DATA} height={48} trend="up" glow />
                </div>
                <div className="flex items-center gap-3">
                  <HudAiStatus status="online" size="sm" label="Registry Online" showPulse />
                  <HudAiThinking variant="scan" message="Compiling monochrome tokens" size="sm" icon="cpu" />
                </div>
              </HudCardContent>
            </HudCard>
          </div>
        </section>
        <section className="px-6">
          <div className="mx-auto max-w-7xl space-y-6">
            <div className="space-y-2">
              <HudBadge variant="default" className="w-fit border-white/20 px-2 py-1 font-mono text-[10px] uppercase tracking-[-0.03em]">
                Case Log Archive
              </HudBadge>
              <p className="max-w-2xl font-mono text-xs uppercase tracking-[-0.03em] text-white/60">
                Declassified reports, maintenance findings, and incident reviews streamed from the orbital relay.
              </p>
            </div>

            <div className="overflow-hidden border border-white/10">
              <div className="grid grid-cols-1 divide-x divide-y divide-white/10 md:grid-cols-2 xl:grid-cols-3">
                {CASE_LOG_ENTRIES.map((log, index) => (
                  <article
                    key={log.id}
                    className="group relative flex min-h-[240px] flex-col justify-between bg-background/90 p-8 transition-colors hover:bg-black/55"
                  >
                    <div className="space-y-6">
                      <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.32em] text-white/45">
                        <span className="h-[8px] w-[8px] bg-[#7c3aed] shadow-[0_0_12px_rgba(124,58,237,0.6)]" />
                        <span>{'0' + (index + 1)}</span>
                        <span className="h-[1px] w-full bg-white/10"></span>
                      </div>
                      <h3 className="font-mono text-xl uppercase leading-tight tracking-[-0.02em] text-white sm:text-2xl">
                        {log.title}
                      </h3>
                    </div>
                    <div className="mt-10">
                      <a
                        href={log.href}
                        className="inline-block font-mono text-xs uppercase tracking-[0.38em] text-[#a78bfa] transition-colors group-hover:text-[#c4b5fd]"
                      >
                        + Read the article
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="px-6">
          <div className="max-w-7xl mx-auto space-y-10">
            <header className="flex flex-col gap-3">
              <HudBadge variant="default" className="w-fit tracking-[-0.03em] text-[10px] uppercase font-mono py-1 px-2 border-white/20">
                Spotlight
              </HudBadge>
              <div className="flex flex-wrap items-end justify-between gap-6">
                <div>
                  <h2 className="text-3xl md:text-4xl font-mono uppercase tracking-[-0.03em]">Mission Modules</h2>
                  <p className="text-xs text-white/60 font-mono uppercase tracking-[-0.03em] max-w-2xl">
                    Deploy pre-built control centers for AI ops, market telemetry, and interface primitives.
                  </p>
                </div>
              </div>
            </header>

            <HudTabs
              defaultValue="ai"
              tabs={[
                {
                  label: "AI Console",
                  value: "ai",
                  content: (
                    <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
                      <HudCard className="border-white/10">
                        <HudCardHeader className="border-white/10">
                          <HudCardTitle className="text-sm uppercase tracking-[-0.03em] text-white/80 font-mono">Thinking Loop</HudCardTitle>
                          <HudCardDescription className="text-xs font-mono uppercase tracking-[-0.03em] text-white/60">HUD-ready streaming output for cognitive systems.</HudCardDescription>
                        </HudCardHeader>
                        <HudCardContent className="space-y-5">
                          <HudAiStreamingText
                            text="Synthesizing response layers, aligning monochrome tokens, committing animation frames..."
                            className="text-sm uppercase tracking-[-0.03em] text-white/60"
                          />
                          <div className="flex flex-wrap items-center gap-3">
                            <HudAiStatus status="processing" label="Processing" size="sm" />
                            <HudAiThinking variant="bars" message="Analyzing grid signals" size="sm" icon="sparkles" />
                          </div>
                        </HudCardContent>
                      </HudCard>
                      <HudCard className="border-white/10">
                        <HudCardHeader className="border-white/10">
                          <HudCardTitle className="text-sm uppercase tracking-[-0.03em] text-white/80 font-mono">Telemetry</HudCardTitle>
                          <HudCardDescription className="text-xs font-mono uppercase tracking-[-0.03em] text-white/60"  >Track token usage and latency in one panel.</HudCardDescription>
                        </HudCardHeader>
                        <HudCardContent className="space-y-4">
                          <div className="grid grid-cols-2 gap-4">
                            <HudStatCard label="Token Usage" value="24,580" change={{ value: "12", trend: "up" }} />
                            <HudStatCard label="Latency" value="89 ms" change={{ value: "-8", trend: "down" }} />
                          </div>
                          <HudSparkline data={SPARKLINE_DATA} glow trend="up" height={56} />
                        </HudCardContent>
                      </HudCard>
                    </div>
                  ),
                },
                {
                  label: "Market Deck",
                  value: "markets",
                  content: (
                    <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
                      <HudCard className="border-white/10">
                        <HudCardHeader className="border-white/10">
                          <HudCardTitle className="text-sm uppercase tracking-[-0.03em] text-white/80 font-mono">Crypto Watch</HudCardTitle>
                          <HudCardDescription className="text-xs font-mono uppercase tracking-[-0.03em] text-white/60">Real-time price intelligence with HUD styling.</HudCardDescription>
                        </HudCardHeader>
                        <HudCardContent className="space-y-6">
                          <HudCryptoCard {...CRYPTO_CARD_DATA} interactive className="bg-black" />
                          <HudPriceTicker items={TICKER_ITEMS} speed="slow" />
                        </HudCardContent>
                      </HudCard>
                      <HudCard className="border-white/10">
                        <HudCardHeader className="border-white/10">
                          <HudCardTitle className="text-sm uppercase tracking-[-0.03em] text-white/80 font-mono">Order Depth</HudCardTitle>
                          <HudCardDescription className="text-xs font-mono uppercase tracking-[-0.03em] text-white/60">Order book with animated depth bars.</HudCardDescription>
                        </HudCardHeader>
                        <HudCardContent className="space-y-6">
                          <HudOrderBook bids={ORDER_BOOK_BIDS} asks={ORDER_BOOK_ASKS} currentPrice={3285.56} maxDepth={4} />
                        </HudCardContent>
                      </HudCard>
                    </div>
                  ),
                },
                {
                  label: "Interface Kit",
                  value: "system",
                  content: (
                    <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
                      <HudCard className="border-white/10">
                        <HudCardHeader className="border-white/10">
                          <HudCardTitle className="text-sm uppercase tracking-[-0.03em] text-white/80 font-mono">Surface Controls</HudCardTitle>
                          <HudCardDescription className="text-xs font-mono uppercase tracking-[-0.03em] text-white/60">Combinable cards, alerts, and status badges.</HudCardDescription>
                        </HudCardHeader>
                        <HudCardContent className="grid gap-4">
                          <HudAlert
                            variant="destructive"
                            title="HUD Alignment"
                          />
                          <div className="flex flex-wrap items-center gap-3">
                            <HudBadge variant="outline">hud-corners</HudBadge>
                            <HudBadge variant="outline">scanline</HudBadge>
                            <HudBadge variant="outline">glow</HudBadge>
                          </div>
                          <p className="text-xs font-mono uppercase tracking-[-0.03em] text-white/60">
                            Use the tokens, or override everything—SauceUI stays headless.
                          </p>
                        </HudCardContent>
                      </HudCard>
                      <HudCard className="border-white/10 flex flex-col">
                        <HudCardHeader className="border-white/10">
                          <HudCardTitle className="text-sm uppercase tracking-[-0.03em] text-white/80 font-mono">System Pulse</HudCardTitle>
                          <HudCardDescription className="text-xs font-mono uppercase tracking-[-0.03em] text-white/60">Live metrics stream rendered with HUD primitives.</HudCardDescription>
                        </HudCardHeader>
                        <HudCardContent className="flex-1">
                          <HudWatchlist items={WATCHLIST_ITEMS} showVolume={false} className="h-full" />
                        </HudCardContent>
                      </HudCard>
                    </div>
                  ),
                },
              ]}
            />
          </div>
        </section>

        <section className="px-6">
          <div className="max-w-7xl mx-auto grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <HudCard className="border-white/10">
              <HudCardHeader className="border-white/10">
                <HudCardTitle className="text-sm uppercase tracking-[-0.03em] text-white/80 font-mono">Mission Feed</HudCardTitle>
                <HudCardDescription className="text-xs font-mono uppercase tracking-[-0.03em] text-white/60">Deterministic log viewer for deploy events.</HudCardDescription>
              </HudCardHeader>
              <HudCardContent>
                <HudLogViewer height={320} title="" description="" entries={LOG_ENTRIES} />
              </HudCardContent>
            </HudCard>

            <HudComparePanel
              title="Integration Matrix"
              description="Pair SauceUI with your existing workflow—frameworks on the left, design on the right."
              left={{
                title: COMPARE_LEFT.title,
                subtitle: COMPARE_LEFT.subtitle,
                value: COMPARE_LEFT.value,
                badges: COMPARE_LEFT.badges,
                description: COMPARE_LEFT.description,
              }}
              right={{
                title: COMPARE_RIGHT.title,
                subtitle: COMPARE_RIGHT.subtitle,
                value: COMPARE_RIGHT.value,
                badges: COMPARE_RIGHT.badges,
                description: COMPARE_RIGHT.description,
              }}
              metrics={COMPARE_METRICS}
              dividerLabel="Sync"
            />
          </div>
        </section>

        <section className="px-6">
          <div className="max-w-7xl mx-auto space-y-10">
            <header className="flex flex-col gap-3">
              <HudBadge variant="hud" className="w-fit tracking-[-0.03em] text-[10px] uppercase font-mono py-1 px-2 border-white/20">
                Deploy
              </HudBadge>
              <h2 className="text-3xl md:text-4xl font-mono uppercase tracking-[-0.03em]">Launch Protocol</h2>
              <p className="max-w-3xl text-sm text-white/60 font-mono uppercase tracking-[-0.03em]">
                Pick your entry point, clone the repo, or execute a terminal command. SauceUI ships with missions for
                every stack.
              </p>
            </header>

            <div className="grid gap-6 md:grid-cols-3">
              {CALL_TO_ACTIONS.map((cta) => (
                <HudCard key={cta.title} className="border">
                  <HudCardHeader className="border bg-black/20 flex flex-row items-center gap-3">
                    <div className="h-10 w-10 flex items-center justify-center border border-border">
                      {cta.icon}
                    </div>
                    <div>
                      <HudCardTitle className="text-sm uppercase tracking-[-0.03em] text-white/80 font-mono">{cta.title}</HudCardTitle>
                      <HudCardDescription className="text-xs uppercase tracking-[-0.03em] text-white/60 font-mono">{cta.description}</HudCardDescription>
                    </div>
                  </HudCardHeader>
                  <HudCardFooter className="border-t border-white/10">
                    <HudButton asChild variant="default" size="sm" className="ml-auto tracking-[-0.03em]">
                      <Link href={cta.href}>
                        ||| Execute <ArrowRight className="ml-2 h-3 w-3" />
                      </Link>
                    </HudButton>
                  </HudCardFooter>
                </HudCard>
              ))}
            </div>

            <HudAlert
              variant="default"
              title="SauceUI CLI"
              className="border-white/20"
            />
          </div>
        </section>
      </main>
    </div>
  )
}
