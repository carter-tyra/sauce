"use client"

import * as React from "react"
import rawRegistry from "@/registry.json"
import { cn } from "@/lib/utils"
import {
  HudSidebar,
  HudSidebarContent,
  HudSidebarGroup,
  HudSidebarGroupLabel,
  HudSidebarHeader,
  HudSidebarInset,
  HudSidebarMenu,
  HudSidebarMenuButton,
  HudSidebarMenuItem,
  HudSidebarProvider,
  HudSidebarSeparator,
  HudSidebarTrigger,
} from "@/registry/sauce/ui/hud-sidebar-two"
import { HudCombobox } from "@/registry/sauce/ui/hud-combobox"
import { HudInput } from "@/registry/sauce/ui/hud-input"
import { HudScrollArea } from "@/registry/sauce/ui/hud-scroll-area"
import { HudBadge } from "@/registry/sauce/ui/hud-badge"
import { HudContainer } from "@/registry/sauce/ui/hud-container"
import { HudButton } from "@/registry/sauce/ui/hud-button"
import { HudTabs } from "@/registry/sauce/ui/hud-tabs"
import { HudTextarea } from "@/registry/sauce/ui/hud-textarea"
import { HudSlider } from "@/registry/sauce/ui/hud-slider"
import { HudSwitch } from "@/registry/sauce/ui/hud-switch"
import { HudSelect } from "@/registry/sauce/ui/hud-select"
import { HudSkeleton } from "@/registry/sauce/ui/hud-skeleton"
import { HudSeparator } from "@/registry/sauce/ui/hud-separator"
import { HudCodeBlock } from "@/registry/sauce/ui/hud-code-block"
import { HudLabel } from "@/registry/sauce/ui/hud-label"

type RegistryItem = {
  name: string
  title?: string
  description?: string
  files: { path: string }[]
}

type ComponentOption = {
  value: string
  label: string
  description?: string
  importPath: string
  importAlias: string
  exportName: string
}

type PreviewSettings = {
  width: number
  height: number
  padding: number
  background: "grid" | "dotted" | "scan" | "solid" | "none"
  wrapInContainer: boolean
  fullWidth: boolean
  autoHeight: boolean
}

type RegistrySchema = { items: RegistryItem[] }

const registry = rawRegistry as RegistrySchema

const componentImporters = import.meta.glob("../../registry/sauce/ui/**/*.tsx")

const toPascalCase = (input: string) =>
  input
    .split(/[\s-_]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("")

const hudComponentOptions: ComponentOption[] = registry.items
  .filter((item) =>
    item.files?.some((file) => file.path.startsWith("registry/sauce/ui/")),
  )
  .map((item) => {
    const baseFile = item.files.find((file) => file.path.endsWith(".tsx")) ?? item.files[0]
    const importPath = `../../${baseFile.path.replace(/\.tsx$/, ".tsx")}`
    const importAlias = `@/${baseFile.path.replace(/\.tsx$/, "")}`
    const exportName = toPascalCase(item.name)
    return {
      value: item.name,
      label: item.title ?? exportName,
      description: item.description,
      importPath,
      importAlias,
      exportName,
    }
  })
  .sort((a, b) => a.label.localeCompare(b.label))

const backgroundClasses: Record<PreviewSettings["background"], string> = {
  grid: "bg-[linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(0deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:24px_24px]",
  dotted: "bg-[radial-gradient(circle,rgba(255,255,255,0.12)_1px,transparent_1px)] bg-[size:18px_18px]",
  scan: "hud-scanline",
  solid: "bg-hud-bg/60",
  none: "",
}

const DEFAULT_PRESETS: Record<string, any> = {
  "hud-badge": { children: "Signal Locked", variant: "hud" },
  "hud-button": { children: "Engage Systems", variant: "hud", corners: "all" },
  "hud-alert": {
    title: "System Warning",
    description: "Cooling loop delta exceeded safe threshold.",
    variant: "warning",
    glow: "subtle",
  },
  "hud-accordion": {
    allowMultiple: true,
    items: [
      { title: "Mission Status", content: "All uplink stations reporting nominal power." },
      { title: "Telemetry", content: "Packet integrity at 99.7% with minor drift detected." },
    ],
  },
  "hud-tabs": {
    tabs: [
      { label: "Systems", value: "systems", content: "Core systems online." },
      { label: "Logs", value: "logs", content: "Last anomaly 12 minutes ago." },
      { label: "Ops", value: "ops", content: "Deployment window green." },
    ],
    defaultValue: "systems",
  },
  "hud-progress": { value: 64, variant: "glow" },
  "hud-meter": { value: 72, label: "Utilization" },
  "hud-stat-card": {
    title: "Latency",
    value: "32 ms",
    change: { value: "+2.1 ms", trend: "up" },
    subtitle: "Live uplink",
  },
  "hud-sparkline": { data: [10, 14, 18, 16, 20, 22, 26, 24], trend: "up", glow: true },
  "hud-gauge": { value: 68, label: "Load Factor", size: "md" },
  "hud-ai-status": { status: "online", label: "Atlas Agent", size: "md", showPulse: true },
  "hud-ai-thinking": { variant: "scan", message: "Triaging telemetry...", icon: "cpu", glow: true },
  "hud-ai-token-usage": {
    used: 18320,
    limit: 60000,
    showPercentage: true,
    showNumbers: true,
    variant: "bar",
  },
  "hud-ai-metrics": {
    metrics: [
      { label: "Requests", value: "12,480", change: 12, trend: "up" },
      { label: "Latency", value: "320ms", change: -6, trend: "down" },
      { label: "Tokens", value: "1.2M", change: 19, trend: "up" },
      { label: "Errors", value: "12", change: 3, trend: "up" },
    ],
    columns: 2,
  },
  "hud-chat-message": {
    role: "assistant",
    content: "HUD assistant standing by for directives.",
    timestamp: "13:07",
    glow: true,
  },
  "hud-chat-input": { placeholder: "Transmit instruction...", loading: false },
  "hud-chat-interface": {
    messages: [
      {
        id: "1",
        role: "assistant",
        content: "Ready to parse incoming telemetry packets.",
        timestamp: "13:05:21",
      },
      {
        id: "2",
        role: "user",
        content: "Run diagnostics on relay cluster bravo.",
        timestamp: "13:05:34",
      },
    ],
    header: "HUD Console",
  },
  "hud-command-panel": {
    title: "Mission Commands",
    columns: 3,
    commands: [
      { id: "deploy", label: "Deploy", description: "Dispatch drone recon." },
      { id: "sync", label: "Sync", description: "Synchronize telemetry." },
      { id: "lock", label: "Lock", description: "Secure channels." },
    ],
  },
  "hud-command": {
    groups: [
      {
        heading: "Operations",
        items: [
          { id: "sync", label: "Resync Uplink", description: "Stabilize link A-7." },
          { id: "scan", label: "Deep Scan", description: "Sweep sector delta." },
        ],
      },
    ],
    open: true,
  },
  "hud-dropdown": {
    trigger: "Open Actions",
    items: [
      { label: "Calibrate", description: "Re-align dish", id: "calibrate" },
      { label: "Suspend", description: "Pause stream", id: "suspend" },
    ],
  },
  "hud-combobox": {
    options: [
      { value: "alpha", label: "Cluster Alpha" },
      { value: "beta", label: "Cluster Beta" },
      { value: "gamma", label: "Cluster Gamma" },
    ],
    placeholder: "Select cluster...",
  },
  "hud-log-viewer": {
    height: 220,
    entries: [
      { id: "l-1", timestamp: "13:02:12", level: "info", message: "Uplink established." },
      { id: "l-2", timestamp: "13:03:55", level: "warn", message: "Packet jitter detected." },
      { id: "l-3", timestamp: "13:04:11", level: "debug", message: "Applying corrective phase." },
    ],
  },
  "hud-price-ticker": {
    items: [
      { symbol: "ETH", name: "Ether", price: 3285.56, change: 24.32, changePercent: 3.42 },
      { symbol: "BTC", name: "Bitcoin", price: 48234.12, change: -145.12, changePercent: -0.3 },
      { symbol: "SOL", name: "Solana", price: 148.91, change: -2.54, changePercent: -1.68 },
    ],
  },
  "hud-order-book": {
    bids: [
      { price: 3285.1, amount: 1.23, total: 1.23 },
      { price: 3284.8, amount: 2.14, total: 3.37 },
    ],
    asks: [
      { price: 3286.2, amount: 1.12, total: 1.12 },
      { price: 3286.6, amount: 1.54, total: 2.66 },
    ],
    currentPrice: 3285.9,
  },
  "hud-task-board": {
    columns: [
      { id: "todo", title: "Incoming", description: "Queued directives" },
      { id: "doing", title: "Active", description: "Execution" },
    ],
    tasks: [
      { id: "task-1", columnId: "todo", title: "Calibrate relay beta", priority: "high", progress: 35 },
      { id: "task-2", columnId: "doing", title: "Scan debris field", priority: "medium", progress: 68 },
    ],
  },
  "hud-team-selector": {
    teams: [
      { id: "atlas", name: "Atlas Ops", plan: "Enterprise", logo: "AT" },
      { id: "mercury", name: "Mercury AI", plan: "Growth", logo: "ME" },
    ],
    showPlan: true,
    showAddTeam: true,
  },
  "hud-terminal": {
    lines: [
      { id: "line-1", type: "input", content: "connect uplink --secure" },
      { id: "line-2", type: "output", content: "Establishing secure channel..." },
      { id: "line-3", type: "success", content: "Link stabilized." },
    ],
    prompt: "hud@control:~$",
    title: "HUD Terminal",
  },
  "hud-timeline": {
    events: [
      { date: "00", intensity: 0.25 },
      { date: "04", intensity: 0.48 },
      { date: "08", intensity: 0.66 },
      { date: "12", intensity: 0.52 },
      { date: "16", intensity: 0.88 },
    ],
  },
  "hud-table": {
    columns: [
      { key: "system", label: "System", width: "40%" },
      { key: "status", label: "Status", width: "30%" },
      { key: "latency", label: "Latency", width: "30%" },
    ],
    data: [
      { system: "Relay A-7", status: "Nominal", latency: "32ms" },
      { system: "Relay B-2", status: "Drift", latency: "48ms" },
    ],
  },
  "hud-diagonal-background": {
    width: 260,
    height: 200,
    color: "#38bdf8",
    opacity: 0.35,
    angle: 45,
    frequency: 12,
    spacing: 8,
    speed: 1.2,
    direction: "top-left",
  },
  "hud-ascii-background": {
    width: 260,
    height: 200,
    characters: "*+-",
    density: 4,
    animate: true,
  },
  "hud-dotted-background": {
    density: "normal",
    animated: true,
    className: "h-48 w-full flex items-center justify-center text-xs font-mono text-white/60",
    children: "HUD dotted background",
  },
  "hud-watchlist": {
    items: [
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
    ],
    showVolume: true,
  },
  "hud-clock": { twelveHour: false, showSeconds: true },
  "hud-slider": { defaultValue: 64, label: "Sensitivity", showValue: true, glow: true },
  "hud-switch": { label: "Auto Sync", defaultChecked: true, glow: true },
  "hud-radio": { label: "Enable", defaultChecked: true },
  "hud-checkbox": { label: "Include Diagnostics", defaultChecked: true },
  "hud-input": { placeholder: "Type command...", defaultValue: "" },
  "hud-textarea": { placeholder: "Mission briefing...", defaultValue: "Hold orbit and await further instructions." },
  "hud-select": {
    label: "Channel",
    value: "alpha",
    options: [
      { value: "alpha", label: "Alpha" },
      { value: "beta", label: "Beta" },
      { value: "gamma", label: "Gamma" },
    ],
  },
}

const FALLBACK_PRESET = { children: "HUD component preview" }

const deepClone = <T,>(value: T): T => {
  const cloneFn = (globalThis as any).structuredClone
  if (typeof cloneFn === "function") {
    return cloneFn(value)
  }
  return JSON.parse(JSON.stringify(value))
}

const prepareProps = (component: string, sourceProps: Record<string, any>): Record<string, any> => {
  const props = JSON.parse(JSON.stringify(sourceProps ?? {}))

  if (component === "hud-dropdown" && Array.isArray(props.items)) {
    props.items = props.items.map((item: any) => ({
      ...item,
      onClick: () => console.log(`[hud-dropdown] ${item.label ?? "item"} clicked`),
    }))
  }

  if (component === "hud-combobox") {
    props.onValueChange ||= (value: string) => console.log(`[hud-combobox] selected ${value}`)
  }

  if (component === "hud-chat-interface") {
    props.onSendMessage ||= (message: string) => console.log(`[hud-chat-interface] ${message}`)
  }

  if (component === "hud-chat-input") {
    props.onSubmit ||= (message: string) => console.log(`[hud-chat-input] ${message}`)
  }

  if (component === "hud-command-panel") {
    props.onCommand ||= (commandId: string) => console.log(`[hud-command-panel] ${commandId}`)
  }

  return props
}

class PreviewErrorBoundary extends React.Component<{ fallback: React.ReactNode }, { hasError: boolean }> {
  constructor(props: { fallback: React.ReactNode }) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error: any) {
    console.error("Component preview error:", error)
  }

  componentDidUpdate(prevProps: { fallback: React.ReactNode }) {
    if (prevProps !== this.props && this.state.hasError) {
      this.setState({ hasError: false })
    }
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback
    }
    return this.props.children
  }
}

function ComponentPreview({
  option,
  props,
}: {
  option: ComponentOption
  props: Record<string, any>
}) {
  const [Component, setComponent] = React.useState<React.ComponentType<any> | null>(null)
  const [error, setError] = React.useState<string | null>(null)

  React.useEffect(() => {
    let active = true
    setComponent(null)
    setError(null)

    const importer = componentImporters[option.importPath]
    if (!importer) {
      setError(`Unable to locate module for ${option.label}`)
      return
    }

    importer()
      .then((mod) => {
        if (!active) return
        const Export =
          mod[option.exportName as keyof typeof mod] ??
          mod.default ??
          mod[Object.keys(mod)[0] as keyof typeof mod]

        if (!Export || typeof Export !== "function") {
          setError(`Export "${option.exportName}" not found in module.`)
          return
        }
        setComponent(() => Export as React.ComponentType<any>)
      })
      .catch((err) => {
        console.error(err)
        if (active) setError(err.message ?? "Failed to load component.")
      })

    return () => {
      active = false
    }
  }, [option])

  if (error) {
    return (
      <div className="text-xs font-mono text-red-400">
        {error}
      </div>
    )
  }

  if (!Component) {
    return <HudSkeleton className="h-48 w-full" />
  }

  return (
    <PreviewErrorBoundary fallback={<div className="text-xs font-mono text-red-400">Component threw an error while rendering.</div>}>
      <Component {...props} />
    </PreviewErrorBoundary>
  )
}

export default function Playground() {
  const [filterQuery, setFilterQuery] = React.useState("")
  const [selectedValue, setSelectedValue] = React.useState(
    hudComponentOptions[0]?.value ?? "",
  )

  const filteredOptions = React.useMemo(() => {
    const query = filterQuery.trim().toLowerCase()
    if (!query) return hudComponentOptions
    return hudComponentOptions.filter(
      (option) =>
        option.label.toLowerCase().includes(query) ||
        option.value.toLowerCase().includes(query),
    )
  }, [filterQuery])

  const selectedOption = hudComponentOptions.find(
    (option) => option.value === selectedValue,
  )

  React.useEffect(() => {
    if (!selectedOption && filteredOptions.length > 0) {
      setSelectedValue(filteredOptions[0].value)
    }
  }, [filteredOptions, selectedOption])

  if (!selectedOption) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-black p-6">
        <div className="space-y-3 text-center">
          <HudBadge variant="outline">HUD Playground</HudBadge>
          <p className="font-mono text-sm text-white/60">
            No HUD components found in the registry.
          </p>
        </div>
      </div>
    )
  }

  const initialPreset =
    (selectedOption && DEFAULT_PRESETS[selectedOption.value]) || FALLBACK_PRESET

  const [componentProps, setComponentProps] = React.useState<Record<string, any>>(
    () => deepClone(initialPreset),
  )
  const [propsEditor, setPropsEditor] = React.useState(
    JSON.stringify(initialPreset, null, 2),
  )
  const [propsError, setPropsError] = React.useState<string | null>(null)

  React.useEffect(() => {
    const preset =
      (selectedOption && DEFAULT_PRESETS[selectedOption.value]) || FALLBACK_PRESET
    setComponentProps(deepClone(preset))
    setPropsEditor(JSON.stringify(preset, null, 2))
    setPropsError(null)
  }, [selectedOption.value])

  const [newPropKey, setNewPropKey] = React.useState("")
  const [newPropValue, setNewPropValue] = React.useState("")
  const [newPropType, setNewPropType] = React.useState<"string" | "number" | "boolean" | "json">("string")

  const [previewSettings, setPreviewSettings] = React.useState<PreviewSettings>({
    width: 520,
    height: 320,
    padding: 24,
    background: "grid",
    wrapInContainer: true,
    fullWidth: false,
    autoHeight: true,
  })

  const applyPropsFromEditor = () => {
    try {
      const parsed = JSON.parse(propsEditor)
      setComponentProps(parsed)
      setPropsError(null)
    } catch (err) {
      setPropsError((err as Error).message)
    }
  }

  const resetPropsToPreset = () => {
    const preset =
      (selectedOption && DEFAULT_PRESETS[selectedOption.value]) || FALLBACK_PRESET
    setComponentProps(deepClone(preset))
    setPropsEditor(JSON.stringify(preset, null, 2))
    setPropsError(null)
  }

  const addCustomProperty = () => {
    if (!newPropKey.trim()) return

    let value: any = newPropValue
    try {
      if (newPropType === "number") value = Number(newPropValue)
      if (newPropType === "boolean") value = newPropValue.toLowerCase() === "true"
      if (newPropType === "json") value = JSON.parse(newPropValue)
    } catch (error) {
      setPropsError("Unable to parse custom property value.")
      return
    }

    setComponentProps((prev) => {
      const updated = { ...prev, [newPropKey]: value }
      setPropsEditor(JSON.stringify(updated, null, 2))
      return updated
    })
    setNewPropKey("")
    setNewPropValue("")
    setPropsError(null)
  }

  const removeProperty = (key: string) => {
    setComponentProps((prev) => {
      const updated = { ...prev }
      delete updated[key]
      setPropsEditor(JSON.stringify(updated, null, 2))
      return updated
    })
  }

  const preparedProps = React.useMemo(
    () => prepareProps(selectedOption.value, componentProps),
    [componentProps, selectedOption.value],
  )

  const importSnippet = selectedOption
    ? `import { ${selectedOption.exportName} } from "${selectedOption.importAlias}";`
    : ""

  const previewStyle: React.CSSProperties = {
    width: previewSettings.fullWidth ? "100%" : `${previewSettings.width}px`,
    minHeight: previewSettings.autoHeight ? `${previewSettings.height}px` : undefined,
    height: previewSettings.autoHeight ? undefined : `${previewSettings.height}px`,
    padding: `${previewSettings.padding}px`,
  }

  return (
    <HudSidebarProvider defaultOpen>
      <HudSidebar className="border-r border-white/10">
        <HudSidebarHeader className="space-y-3 p-4">
          <HudInput
            value={filterQuery}
            onChange={(event) => setFilterQuery(event.target.value)}
            placeholder="Filter components"
          />
          <HudCombobox
            value={selectedOption.value}
            onValueChange={(value) => setSelectedValue(value)}
            options={(filteredOptions.length ? filteredOptions : hudComponentOptions).map(
              (option) => ({
                value: option.value,
                label: option.label,
              }),
            )}
            placeholder="Select a component"
          />
        </HudSidebarHeader>
        <HudSidebarContent className="px-2">
          <HudScrollArea className="h-[calc(100vh-12rem)] px-2">
            <HudSidebarGroup>
              <HudSidebarGroupLabel className="font-mono text-xs uppercase tracking-[-0.03em] text-white/40">
                Components ({filteredOptions.length})
              </HudSidebarGroupLabel>
              <HudSidebarMenu>
                {filteredOptions.map((option) => (
                  <HudSidebarMenuItem key={option.value}>
                    <HudSidebarMenuButton
                      onClick={() => setSelectedValue(option.value)}
                      data-active={selectedOption.value === option.value}
                    >
                      <span className="truncate font-mono text-xs uppercase tracking-[-0.03em]">
                        {option.label}
                      </span>
                    </HudSidebarMenuButton>
                  </HudSidebarMenuItem>
                ))}
                {filteredOptions.length === 0 && (
                  <div className="px-2 py-3 font-mono text-[11px] uppercase tracking-[-0.03em] text-white/40">
                    No matches – adjust your search.
                  </div>
                )}
              </HudSidebarMenu>
            </HudSidebarGroup>
          </HudScrollArea>
        </HudSidebarContent>
      </HudSidebar>

      <HudSidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-3 border-b border-white/10 px-4">
          <HudSidebarTrigger />
          <HudSidebarSeparator orientation="vertical" className="h-6" />
          <div className="flex flex-col gap-1">
            <h1 className="font-brut-bold text-sm uppercase tracking-[-0.03em] text-white">
              {selectedOption.label}
            </h1>
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/50">
              Interactive component laboratory
            </span>
          </div>
          {selectedOption && (
            <HudBadge variant="hud" className="ml-auto font-mono text-[10px] uppercase tracking-[-0.03em]">
              {selectedOption.value}
            </HudBadge>
          )}
        </header>

        <div className="flex flex-1 flex-col gap-6 overflow-y-auto p-6">
          <HudContainer variant="default" className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <HudBadge variant="outline">Preview</HudBadge>
              <HudBadge variant="hud">
                {selectedOption.importAlias.replace("@/registry/sauce/ui/", "ui/")}
              </HudBadge>
            </div>
            <p className="font-mono text-xs uppercase tracking-[-0.03em] text-white/60">
              {selectedOption.description ??
                "Experiment with the Sauce UI HUD components. Adjust props, preview styles, and iterate quickly."}
            </p>
          </HudContainer>

          <div className="grid gap-6 lg:grid-cols-[1.35fr_1fr]">
            <div className="space-y-4">
              {(previewSettings.wrapInContainer && (
                <HudContainer variant="default" className="p-6">
                  <div
                    className={cn(
                      "relative rounded-lg border border-white/10 bg-black/60 transition-all",
                      backgroundClasses[previewSettings.background],
                      "p-4",
                    )}
                  >
                    <div
                      className={cn(
                        "relative flex items-center justify-center overflow-hidden rounded-md border border-white/10 bg-black/40",
                        previewSettings.background === "scan" && "hud-scanline",
                      )}
                      style={previewStyle}
                    >
                      {selectedOption ? (
                        <ComponentPreview option={selectedOption} props={preparedProps} />
                      ) : (
                        <div className="text-sm font-mono text-white/60">
                          Select a component to preview.
                        </div>
                      )}
                    </div>
                  </div>
                </HudContainer>
              )) || (
                <div
                  className={cn(
                    "relative rounded-lg border border-white/10 bg-black/60 p-4 transition-all",
                    backgroundClasses[previewSettings.background],
                  )}
                >
                  <div
                    className={cn(
                      "relative flex items-center justify-center overflow-hidden rounded-md border border-white/10 bg-black/40",
                      previewSettings.background === "scan" && "hud-scanline",
                    )}
                    style={previewStyle}
                  >
                    {selectedOption ? (
                      <ComponentPreview option={selectedOption} props={preparedProps} />
                    ) : (
                      <div className="text-sm font-mono text-white/60">
                        Select a component to preview.
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            <HudTabs
              defaultValue="props"
              tabs={[
                {
                  label: "Props",
                  value: "props",
                  content: (
                    <div className="space-y-3">
                      <HudTextarea
                        value={propsEditor}
                        onChange={(event) => setPropsEditor(event.target.value)}
                        className="min-h-[200px] font-mono text-xs"
                      />
                      {propsError && (
                        <div className="text-xs font-mono text-red-400">{propsError}</div>
                      )}
                      <div className="flex flex-wrap gap-2">
                        <HudButton onClick={applyPropsFromEditor}>Apply Changes</HudButton>
                        <HudButton variant="outline" onClick={resetPropsToPreset}>
                          Reset to Preset
                        </HudButton>
                      </div>
                      <HudSeparator className="my-3" />
                      <div className="grid gap-2">
                        <HudLabel className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/40">
                          Add Property
                        </HudLabel>
                        <div className="grid grid-cols-2 gap-2">
                          <HudInput
                            value={newPropKey}
                            onChange={(event) => setNewPropKey(event.target.value)}
                            placeholder="Key"
                          />
                          <HudSelect
                            value={newPropType}
                            onValueChange={(value) => setNewPropType(value as typeof newPropType)}
                            options={[
                              { value: "string", label: "String" },
                              { value: "number", label: "Number" },
                              { value: "boolean", label: "Boolean" },
                              { value: "json", label: "JSON" },
                            ]}
                          />
                        </div>
                        <HudInput
                          value={newPropValue}
                          onChange={(event) => setNewPropValue(event.target.value)}
                          placeholder="Value"
                        />
                        <HudButton onClick={addCustomProperty} disabled={!newPropKey}>
                          Add Property
                        </HudButton>
                      </div>
                      <HudSeparator className="my-3" />
                      <div className="space-y-2">
                        <HudLabel className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/40">
                          Current Properties
                        </HudLabel>
                        {Object.keys(componentProps).length === 0 && (
                          <p className="text-xs font-mono text-white/40">No props applied.</p>
                        )}
                        <div className="space-y-1">
                          {Object.entries(componentProps).map(([key, value]) => (
                            <div
                              key={key}
                              className="flex items-center justify-between rounded border border-white/10 bg-black/40 px-3 py-2"
                            >
                              <div className="flex flex-col">
                                <span className="font-mono text-[11px] uppercase tracking-[-0.03em] text-white/70">
                                  {key}
                                </span>
                                <span className="font-mono text-[11px] text-white/40">
                                  {typeof value === "object"
                                    ? JSON.stringify(value)
                                    : String(value)}
                                </span>
                              </div>
                              <HudButton
                                size="sm"
                                variant="outline"
                                onClick={() => removeProperty(key)}
                              >
                                Remove
                              </HudButton>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  ),
                },
                {
                  label: "Preview Settings",
                  value: "settings",
                  content: (
                    <div className="space-y-4">
                      <HudSlider
                        label={`Width (${previewSettings.width}px)`}
                        min={240}
                        max={960}
                        value={previewSettings.width}
                        onChange={(event) =>
                          setPreviewSettings((prev) => ({
                            ...prev,
                            width: Number(event.target.value),
                          }))
                        }
                      />
                      <HudSlider
                        label={`Height (${previewSettings.height}px)`}
                        min={180}
                        max={640}
                        value={previewSettings.height}
                        onChange={(event) =>
                          setPreviewSettings((prev) => ({
                            ...prev,
                            height: Number(event.target.value),
                          }))
                        }
                      />
                      <HudSlider
                        label={`Padding (${previewSettings.padding}px)`}
                        min={0}
                        max={80}
                        value={previewSettings.padding}
                        onChange={(event) =>
                          setPreviewSettings((prev) => ({
                            ...prev,
                            padding: Number(event.target.value),
                          }))
                        }
                      />
                      <HudSelect
                        label="Background"
                        value={previewSettings.background}
                        onValueChange={(value) =>
                          setPreviewSettings((prev) => ({
                            ...prev,
                            background: value as PreviewSettings["background"],
                          }))
                        }
                        options={[
                          { value: "grid", label: "HUD Grid" },
                          { value: "dotted", label: "Dotted" },
                          { value: "scan", label: "Scanlines" },
                          { value: "solid", label: "Solid" },
                          { value: "none", label: "Transparent" },
                        ]}
                      />
                      <div className="space-y-2">
                        <HudSwitch
                          label="Wrap preview in container"
                          checked={previewSettings.wrapInContainer}
                          onCheckedChange={(checked) =>
                            setPreviewSettings((prev) => ({
                              ...prev,
                              wrapInContainer: checked,
                            }))
                          }
                          glow
                        />
                        <HudSwitch
                          label="Full width preview"
                          checked={previewSettings.fullWidth}
                          onCheckedChange={(checked) =>
                            setPreviewSettings((prev) => ({
                              ...prev,
                              fullWidth: checked,
                            }))
                          }
                          glow
                        />
                        <HudSwitch
                          label="Auto height"
                          checked={previewSettings.autoHeight}
                          onCheckedChange={(checked) =>
                            setPreviewSettings((prev) => ({
                              ...prev,
                              autoHeight: checked,
                            }))
                          }
                          glow
                        />
                      </div>
                    </div>
                  ),
                },
                {
                  label: "Info",
                  value: "info",
                  content: (
                    <div className="space-y-3">
                      <HudBadge variant="outline">Import</HudBadge>
                      <HudCodeBlock
                        language="tsx"
                        code={importSnippet}
                      />
                      <HudSeparator className="my-3" />
                      <HudBadge variant="outline">Props Snapshot</HudBadge>
                      <HudCodeBlock
                        language="json"
                        code={JSON.stringify(componentProps ?? {}, null, 2)}
                      />
                    </div>
                  ),
                },
              ]}
            />
          </div>
        </div>
      </HudSidebarInset>
    </HudSidebarProvider>
  )
}
