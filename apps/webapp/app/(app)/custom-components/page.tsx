"use client"

import * as React from "react"

import { OpenInV0Button } from "@/components/open-in-v0"
import { AgentDataOverview } from "@/registry/sauce/blocks/agent-data-overview"
import { CommandCenter } from "@/registry/sauce/blocks/command-center"
import { DataAnalysisPanel } from "@/registry/sauce/blocks/data-analysis-panel"
import { MissionAnalyticsDashboard } from "@/registry/sauce/blocks/mission-analytics-dashboard"
import { OrbDemo } from "@/components/orb"
import { HudAccordion } from "@/registry/sauce/ui/hud-accordion"
import { HudAiChat } from "@/registry/sauce/ui/hud-ai-chat"
import { HudAiMetrics } from "@/registry/sauce/ui/hud-ai-metrics"
import { HudAiModelSelector } from "@/registry/sauce/ui/hud-ai-model-selector"
import { HudAiStatus } from "@/registry/sauce/ui/hud-ai-status"
import { HudAiStreamingText } from "@/registry/sauce/ui/hud-ai-streaming-text"
import { HudAiThinking } from "@/registry/sauce/ui/hud-ai-thinking"
import { HudAiTokenUsage } from "@/registry/sauce/ui/hud-ai-token-usage"
import { HudAlert } from "@/registry/sauce/ui/hud-alert"
import { HudAreaChart } from "@/registry/sauce/ui/hud-area-chart"
import { HudAvatar } from "@/registry/sauce/ui/hud-avatar"
import { HudBadge } from "@/registry/sauce/ui/hud-badge"
import { HudBarChart } from "@/registry/sauce/ui/hud-bar-chart"
import { HudBreadcrumb } from "@/registry/sauce/ui/hud-breadcrumb"
import { HudButton } from "@/registry/sauce/ui/hud-button"
import {
  HudButtonGroup,
  HudButtonGroupSeparator,
  HudButtonGroupText,
} from "@/registry/sauce/ui/hud-button-group"
import { HudCalendar } from "@/registry/sauce/ui/hud-calendar"
import { HudCallout } from "@/registry/sauce/ui/hud-callout"
import { HudCard } from "@/registry/sauce/ui/hud-card"
import { HudChatInput } from "@/registry/sauce/ui/hud-chat-input"
import { HudChatInterface } from "@/registry/sauce/ui/hud-chat-interface"
import { HudChatMessage } from "@/registry/sauce/ui/hud-chat-message"
import { HudCheckbox } from "@/registry/sauce/ui/hud-checkbox"
import { HudClock } from "@/registry/sauce/ui/hud-clock"
import { HudCodeBlock } from "@/registry/sauce/ui/hud-code-block"
import { HudColorPicker } from "@/registry/sauce/ui/hud-color-picker"
import { HudCombobox } from "@/registry/sauce/ui/hud-combobox"
import { HudComboboxDemo } from "@/components/demos/hud-combobox-demo"
import { HudCommand } from "@/registry/sauce/ui/hud-command"
import { HudCommandDemo } from "@/components/demos/hud-command-demo"
import { HudCommandPanel } from "@/registry/sauce/ui/hud-command-panel"
import { HudComparePanel } from "@/registry/sauce/ui/hud-compare-panel"
import { HudCompositeChart } from "@/registry/sauce/ui/hud-composite-chart"
import { HudContainer } from "@/registry/sauce/ui/hud-container"
import { HudContextMenu } from "@/registry/sauce/ui/hud-context-menu"
import { HudContextMenuDemo } from "@/components/demos/hud-context-menu-demo"
import { HudCryptoCard } from "@/registry/sauce/ui/hud-crypto-card"
import { HudCursor } from "@/registry/sauce/ui/hud-cursor"
import { HudDataGrid } from "@/registry/sauce/ui/hud-data-grid"
import { HudDataPanel } from "@/registry/sauce/ui/hud-data-panel"
import { HudDock } from "@/registry/sauce/ui/hud-dock"
import { HudDonutChart } from "@/registry/sauce/ui/hud-donut-chart"
import { HudDropdown } from "@/registry/sauce/ui/hud-dropdown"
import { HudFileUpload } from "@/registry/sauce/ui/hud-file-upload"
import { HudFilterPanel } from "@/registry/sauce/ui/hud-filter-panel"
import { HudDottedBackground } from "@/registry/sauce/ui/hud-dotted-background"
import { HudGauge } from "@/registry/sauce/ui/hud-gauge"
import { HudGeometricIcon } from "@/registry/sauce/ui/hud-geometric-icon"
import { HudGlobe } from "@/registry/sauce/ui/hud-globe"
import { HudGrid } from "@/registry/sauce/ui/hud-grid"
import { HudHeatmap } from "@/registry/sauce/ui/hud-heatmap"
import { HudImage } from "@/registry/sauce/ui/hud-image"
import { HudInput } from "@/registry/sauce/ui/hud-input"
import { HudKbd } from "@/registry/sauce/ui/hud-kbd"
import { HudKeyboard } from "@/registry/sauce/ui/hud-keyboard"
import { HudLabel } from "@/registry/sauce/ui/hud-label"
import { HudLanyard } from "@/registry/sauce/ui/hud-lanyard"
import { HudLineChart } from "@/registry/sauce/ui/hud-line-chart"
import { HudLogViewer } from "@/registry/sauce/ui/hud-log-viewer"
import { HudMeter } from "@/registry/sauce/ui/hud-meter"
import { HudModal } from "@/registry/sauce/ui/hud-modal"
import { HudNavbar } from "@/registry/sauce/ui/hud-navbar"
import { HudNotification } from "@/registry/sauce/ui/hud-notification"
import { HudNotificationCenter } from "@/registry/sauce/ui/hud-notification-center"
import { HudOrderBook } from "@/registry/sauce/ui/hud-order-book"
import { HudPagination } from "@/registry/sauce/ui/hud-pagination"
import { HudPattern } from "@/registry/sauce/ui/hud-pattern"
import {
  HudPopover,
  HudPopoverContent,
  HudPopoverTrigger,
} from "@/registry/sauce/ui/hud-popover"
import { HudPopoverDemo } from "@/components/demos/hud-popover-demo"
import { HudPortfolioSummary } from "@/registry/sauce/ui/hud-portfolio-summary"
import { HudPriceTicker } from "@/registry/sauce/ui/hud-price-ticker"
import { HudProductGrid } from "@/registry/sauce/ui/hud-product-grid"
import { HudProgress } from "@/registry/sauce/ui/hud-progress"
import { HudRadarChart } from "@/registry/sauce/ui/hud-radar-chart"
import { HudRadialChart } from "@/registry/sauce/ui/hud-radial-chart"
import { HudRadio } from "@/registry/sauce/ui/hud-radio"
import { HudRegionMap } from "@/registry/sauce/ui/hud-region-map"
import { HudResizablePanel } from "@/registry/sauce/ui/hud-resizable"
import { HudReticle } from "@/registry/sauce/ui/hud-reticle"
import { HudRiskMatrix } from "@/registry/sauce/ui/hud-risk-matrix"
import { HudScanner } from "@/registry/sauce/ui/hud-scanner"
import { HudScrollArea } from "@/registry/sauce/ui/hud-scroll-area"
import { HudSelect } from "@/registry/sauce/ui/hud-select"
import { HudSeparator } from "@/registry/sauce/ui/hud-separator"
import { HudSidebar } from "@/registry/sauce/ui/hud-sidebar"
import { HudSidebarCommand } from "@/registry/sauce/ui/hud-sidebar-command"
import { HudSidebarDashboard } from "@/registry/sauce/ui/hud-sidebar-dashboard"
import { HudSidebarFloating } from "@/registry/sauce/ui/hud-sidebar-floating"
import { HudSidebarMinimal } from "@/registry/sauce/ui/hud-sidebar-minimal"
import { HudSidebarRail } from "@/registry/sauce/ui/hud-sidebar-rail"
import { HudSidebarTabbed } from "@/registry/sauce/ui/hud-sidebar-tabbed"
import { HudSidebarTree } from "@/registry/sauce/ui/hud-sidebar-tree"
import { HudSkeleton } from "@/registry/sauce/ui/hud-skeleton"
import { HudSlider } from "@/registry/sauce/ui/hud-slider"
import { HudSparkline } from "@/registry/sauce/ui/hud-sparkline"
import { HudStatCard } from "@/registry/sauce/ui/hud-stat-card"
import { HudStatusBar } from "@/registry/sauce/ui/hud-status-bar"
import { HudStepper } from "@/registry/sauce/ui/hud-stepper"
import { HudSwitch } from "@/registry/sauce/ui/hud-switch"
import { HudTabs, HudTabsTrigger, HudTabsList, HudTabsContent } from "@/registry/sauce/ui/hud-tabs"
import { HudTable, HudTableHeader, HudTableRow, HudTableHead, HudTableCell, HudTableBody } from "@/registry/sauce/ui/hud-table"
import { HudTaskBoard } from "@/registry/sauce/ui/hud-task-board"
import { HudTeamSelector } from "@/registry/sauce/ui/hud-team-selector"
import { HudTerminal } from "@/registry/sauce/ui/hud-terminal"
import { HudTextarea } from "@/registry/sauce/ui/hud-textarea"
import { HudTicket } from "@/registry/sauce/ui/hud-ticket"
import { HudTimeline } from "@/registry/sauce/ui/hud-timeline"
import { HudTimePicker } from "@/registry/sauce/ui/hud-time-picker"
import { HudTooltip } from "@/registry/sauce/ui/hud-tooltip"
import { HudTreeView } from "@/registry/sauce/ui/hud-tree-view"
import { HudWatchlist } from "@/registry/sauce/ui/hud-watchlist"
import { HudWaveform } from "@/registry/sauce/ui/hud-waveform"
import { HudWireframe } from "@/registry/sauce/ui/hud-wireframe"
import { Orb } from "@/registry/sauce/ui/hud-orb"
import type { AiMetric } from "@/registry/sauce/ui/hud-ai-metrics"
import type { AiModel } from "@/registry/sauce/ui/hud-ai-model-selector"
import type {
  HudTask,
  HudTaskBoardColumn,
} from "@/registry/sauce/ui/hud-task-board"
import type { Team } from "@/registry/sauce/ui/hud-team-selector"
import type { HudTreeNode } from "@/registry/sauce/ui/hud-tree-view"
import type { PortfolioHolding } from "@/registry/sauce/ui/hud-portfolio-summary"
import type { HudProductItem } from "@/registry/sauce/ui/hud-product-grid"
import type { HudDonutChartDataItem } from "@/registry/sauce/ui/hud-donut-chart"
import type { OrderBookEntry } from "@/registry/sauce/ui/hud-order-book"
import type { TickerItem } from "@/registry/sauce/ui/hud-price-ticker"
import type { WatchlistItem } from "@/registry/sauce/ui/hud-watchlist"
import type { HudDataGridColumn } from "@/registry/sauce/ui/hud-data-grid"
import type { HudFilterPanelSection } from "@/registry/sauce/ui/hud-filter-panel"
import type {
  HudCompareMetric,
  HudCompareSide,
} from "@/registry/sauce/ui/hud-compare-panel"
import type { StatusItem } from "@/registry/sauce/ui/hud-status-bar"
import type { HudChartSeries, HudChartDataPoint } from "@/lib/chart-utils"
import { HudCalendarDemo } from "@/components/demos/hud-calendar-demo"
import { HudDrawerDemo } from "@/components/demos/hud-drawer-demo"
import { HudEmptyDemo } from "@/components/demos/hud-empty-demo"
import { HudHoverCardDemo } from "@/components/demos/hud-hover-card-demo"
import { HudSheetDemo } from "@/components/demos/hud-sheet-demo"
import HudSidebarDemo from "@/components/demos/hud-sidebar-demo"
import { HudNavigationMenuDemo } from "@/components/demos/hud-navigation-menu-demo"
import HudAiActionsDemo from "@/components/demos/ai-elements/hud-ai-actions-demo"
import HudAiChatbotDemo from "@/components/demos/ai-elements/hud-ai-chatbot-demo"
import HudAiCodeBlockDarkDemo from "@/components/demos/ai-elements/hud-ai-code-block-dark-demo"
import HudAiConversationDemo from "@/components/demos/ai-elements/hud-ai-conversation-demo"
import HudAiSourcesDemo from "@/components/demos/ai-elements/hud-ai-sources-demo"
import HudAiToolDemo from "@/components/demos/ai-elements/hud-ai-tool-demo"
import HudAiToolOutputAvailableDemo from "@/components/demos/ai-elements/hud-ai-tool-output-available-demo"
import HudAiToolOutputErrorDemo from "@/components/demos/ai-elements/hud-ai-tool-output-error-demo"
import HudAiToolInputStreamingDemo from "@/components/demos/ai-elements/hud-ai-tool-input-streaming-demo"
import HudAiToolInputDemo from "@/components/demos/ai-elements/hud-ai-tool-input-demo"
import HudAiWorkflowDemo from "@/components/demos/ai-elements/hud-ai-workflow-demo"
import HudArtifactsDemo from "@/components/demos/ai-elements/hud-artifacts-demo"
import HudAiChainOfThoughtDemo from "@/components/demos/ai-elements/hud-ai-chain-of-thought-demo"
import HudAiReasoningDemo from "@/components/demos/ai-elements/hud-ai-reasoning-demo"
import HudV0CloneDemo from "@/components/demos/ai-elements/hud-v0-clone-demo"
import { HudSvgLoaderDemo } from "@/components/demos/hud-elements/hud-svg-loader-demo"

type Showcase = {
  id: string
  label: string
  description: string
  openInV0Name: string
  heightClass: string
  content: React.ReactNode
  category: string
  items?: {
    label: string
    onClick: () => void
  }[]
  labels?: {
    x: string[]
    y: string[]
  }
  cellSize?: number
  columns?: {
    key: string
    label: string
    width: string
    onClick: () => void
  }[]
}

const WAVEFORM_DEMO_DATA = Array.from({ length: 40 }, (_, index) => {
  const primary = (Math.sin(index * 0.27) + 1) / 2
  const secondary = (Math.cos(index * 0.11) + 1) / 2
  return Number((primary * 0.6 + secondary * 0.4).toFixed(4))
})

const SPARKLINE_DEMO_DATA = [
  24, 27, 29, 33, 35, 37, 34, 39, 45, 52, 48, 54, 58, 65, 61,
]

const HEATMAP_DEMO_DATA = [
  [0.12, 0.38, 0.52, 0.66, 0.44],
  [0.24, 0.57, 0.63, 0.72, 0.58],
  [0.18, 0.44, 0.69, 0.83, 0.76],
  [0.09, 0.33, 0.51, 0.72, 0.88],
  [0.04, 0.21, 0.37, 0.55, 0.73],
]

const AI_METRICS_DATA: AiMetric[] = [
  { label: "Total Requests", value: "12,480", change: 14.2, trend: "up" },
  { label: "Latency", value: "320ms", change: -6.4, trend: "down" },
  { label: "Token Spend", value: "$128.40", change: 8.1, trend: "up" },
  { label: "Tokens Used", value: "1.4M", change: 18.6, trend: "up" },
]

const AI_MODELS_DATA: AiModel[] = [
  {
    id: "gpt-4",
    name: "GPT-4",
    provider: "OpenAI",
    contextWindow: 128,
    costPer1kTokens: 0.03,
  },
  {
    id: "claude-3",
    name: "Claude 3 Opus",
    provider: "Anthropic",
    contextWindow: 200,
    costPer1kTokens: 0.015,
  },
  {
    id: "gemini-pro",
    name: "Gemini Pro",
    provider: "Google",
    contextWindow: 32,
    costPer1kTokens: 0.0005,
  },
  {
    id: "llama-3",
    name: "Llama 3 70B",
    provider: "Meta",
    contextWindow: 8,
    costPer1kTokens: 0.0008,
  },
]

const AI_STREAM_TEXT =
  "Analyzing sensor telemetry, cross-referencing mission parameters, and broadcasting updated directives."

const TOKEN_USAGE_SAMPLE = { used: 18432, limit: 60000 }

type ChartPoint = HudChartDataPoint & { time: string }

const CHART_TIME_SERIES: ChartPoint[] = [
  { time: "00", alpha: 24, beta: 18, gamma: 12 },
  { time: "04", alpha: 32, beta: 22, gamma: 14 },
  { time: "08", alpha: 28, beta: 20, gamma: 16 },
  { time: "12", alpha: 38, beta: 25, gamma: 20 },
  { time: "16", alpha: 45, beta: 28, gamma: 24 },
  { time: "20", alpha: 40, beta: 26, gamma: 22 },
]

const CHART_AREA_SERIES: HudChartSeries[] = [
  { dataKey: "alpha", name: "Signal", color: "#38bdf8" },
  { dataKey: "beta", name: "Throughput", color: "#f97316" },
]

const CHART_BAR_SERIES: HudChartSeries[] = [
  { dataKey: "alpha", name: "Inbound", color: "#38bdf8" },
  { dataKey: "beta", name: "Outbound", color: "#a855f7" },
]

const CHART_LINE_SERIES: HudChartSeries[] = [
  { dataKey: "gamma", name: "Latency", color: "#22d3ee", strokeWidth: 3 },
]

const RADAR_DATA: HudChartDataPoint[] = [
  { category: "Latency", alpha: 82, beta: 64 },
  { category: "Throughput", alpha: 74, beta: 88 },
  { category: "Resilience", alpha: 91, beta: 76 },
  { category: "Coverage", alpha: 68, beta: 84 },
  { category: "Uptime", alpha: 95, beta: 90 },
]

const RADAR_SERIES: HudChartSeries[] = [
  { dataKey: "alpha", name: "Cluster A", color: "#38bdf8" },
  { dataKey: "beta", name: "Cluster B", color: "#f97316" },
]

const RADIAL_DATA: HudChartDataPoint[] = [
  { name: "Utilization", value: 72 },
  { name: "Reserve", value: 28 },
]

const DONUT_DATA: HudDonutChartDataItem[] = [
  { name: "Navigation", value: 320, color: "#38bdf8" },
  { name: "Telemetry", value: 240, color: "#f97316", pattern: "striped" },
  { name: "Automation", value: 190, color: "#a855f7" },
]

const ORDER_BOOK_BIDS_SAMPLE: OrderBookEntry[] = [
  { price: 3285.1, amount: 1.23, total: 1.23 },
  { price: 3284.8, amount: 2.14, total: 3.37 },
  { price: 3284.3, amount: 0.95, total: 4.32 },
  { price: 3283.7, amount: 1.76, total: 6.08 },
]

const ORDER_BOOK_ASKS_SAMPLE: OrderBookEntry[] = [
  { price: 3286.2, amount: 1.12, total: 1.12 },
  { price: 3286.6, amount: 1.54, total: 2.66 },
  { price: 3287.3, amount: 0.88, total: 3.54 },
  { price: 3288.1, amount: 1.42, total: 4.96 },
]

const PRICE_TICKER_ITEMS: TickerItem[] = [
  {
    symbol: "ETH",
    name: "Ether",
    price: 3285.56,
    change: 24.32,
    changePercent: 3.42,
  },
  {
    symbol: "BTC",
    name: "Bitcoin",
    price: 48234.12,
    change: -145.12,
    changePercent: -0.3,
  },
  {
    symbol: "SOL",
    name: "Solana",
    price: 148.91,
    change: -2.54,
    changePercent: -1.68,
  },
  {
    symbol: "ARB",
    name: "Arbitrum",
    price: 1.32,
    change: 0.12,
    changePercent: 9.84,
  },
]

const WATCHLIST_ITEMS_SAMPLE: WatchlistItem[] = [
  {
    id: "btc",
    symbol: "BTC",
    name: "Bitcoin",
    price: 48234.12,
    change: 354.23,
    changePercent: 0.74,
    volume: 780000000,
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

const PRODUCT_GRID_ITEMS: HudProductItem[] = [
  {
    id: "kit-1",
    name: "Telemetry Pack",
    image: "/sauce.png",
    sales: 1520,
    badge: "hot",
  },
  {
    id: "kit-2",
    name: "Command Console",
    image: "/sauce.png",
    sales: 980,
    badge: "new",
  },
  { id: "kit-3", name: "Sensor Suite", image: "/sauce.png", sales: 1240 },
]

const PORTFOLIO_HOLDINGS: PortfolioHolding[] = [
  {
    symbol: "ETH",
    name: "Ether",
    amount: 24.5,
    value: 3285.56,
    change: 24.3,
    changePercent: 3.42,
    allocation: 42,
  },
  {
    symbol: "BTC",
    name: "Bitcoin",
    amount: 3.8,
    value: 48234.12,
    change: -145.12,
    changePercent: -0.3,
    allocation: 36,
  },
  {
    symbol: "SOL",
    name: "Solana",
    amount: 110,
    value: 148.91,
    change: -2.54,
    changePercent: -1.68,
    allocation: 22,
  },
]

const TASK_BOARD_COLUMNS: HudTaskBoardColumn[] = [
  {
    id: "incoming",
    title: "Incoming",
    description: "queued directives",
    limit: 4,
  },
  { id: "active", title: "Active", description: "live operations", limit: 4 },
  {
    id: "verify",
    title: "Verification",
    description: "awaiting audit",
    limit: 4,
  },
]

const TASK_BOARD_TASKS: HudTask[] = [
  {
    id: "task-1",
    columnId: "incoming",
    title: "Satellite calibration",
    progress: 35,
    priority: "medium",
    dueDate: new Date(),
    tags: [{ label: "S-BAND", variant: "hud" }],
  },
  {
    id: "task-2",
    columnId: "active",
    title: "Deploy anomaly detectors",
    progress: 68,
    priority: "high",
    assignees: [{ id: "ops-1", name: "Ops", initials: "OP" }],
  },
  {
    id: "task-3",
    columnId: "verify",
    title: "Cross-check telemetry",
    progress: 92,
    priority: "low",
    tags: [{ label: "QA", variant: "secondary" }],
  },
]

const TEAM_OPTIONS: Team[] = [
  {
    id: "atlas",
    name: "Atlas Ops",
    plan: "Enterprise",
    logo: () => <span className="text-hud-accent">AT</span>,
  },
  {
    id: "mercury",
    name: "Mercury AI",
    plan: "Growth",
    logo: () => <span className="text-hud-accent">ME</span>,
  },
  {
    id: "relay",
    name: "Relay Control",
    plan: "Starter",
    logo: () => <span className="text-hud-accent">RC</span>,
  },
]

const TREE_DATA: HudTreeNode[] = [
  {
    id: "root",
    label: "Mission Control",
    children: [
      {
        id: "telemetry",
        label: "Telemetry",
        children: [
          { id: "uplink", label: "Uplink Stations" },
          { id: "downlink", label: "Downlink Buffers" },
        ],
      },
      {
        id: "systems",
        label: "Systems",
        children: [
          { id: "ai", label: "AI Agents" },
          { id: "security", label: "Security Reports" },
        ],
      },
    ],
  },
]

type SystemRow = {
  id: string
  signal: string
  latency: string
  uptime: string
}

const DATA_GRID_ROWS: SystemRow[] = [
  { id: "alpha", signal: "Alpha Ridge", latency: "32ms", uptime: "99.9%" },
  { id: "beta", signal: "Beta Node", latency: "44ms", uptime: "99.6%" },
  { id: "gamma", signal: "Gamma Relay", latency: "28ms", uptime: "99.2%" },
]

const DATA_GRID_COLUMNS: HudDataGridColumn<SystemRow>[] = [
  { key: "id", header: "ID", sortable: true },
  { key: "signal", header: "Signal", sortable: true, filterable: true },
  { key: "latency", header: "Latency" },
  { key: "uptime", header: "Uptime", sortable: true },
]

const FILTER_PANEL_SECTIONS: HudFilterPanelSection[] = [
  {
    id: "mission",
    title: "Mission Filters",
    columns: 2,
    controls: [
      {
        id: "status",
        type: "select",
        props: {
          label: "Status",
          options: [
            { value: "all", label: "All" },
            { value: "online", label: "Online" },
          ],
        },
      },
      {
        id: "critical",
        type: "checkbox",
        label: "Critical Only",
        description: "Show priority anomalies",
        props: { defaultChecked: true },
      },
      {
        id: "threshold",
        type: "slider",
        label: "Threshold",
        props: { defaultValue: 60, min: 0, max: 100 },
      },
      {
        id: "auto-resolve",
        type: "switch",
        label: "Auto Resolve",
        props: { defaultChecked: true },
      },
    ],
  },
  {
    id: "channels",
    title: "Channels",
    columns: 3,
    controls: [
      {
        id: "bandwidth",
        type: "button-group",
        label: "Bandwidth",
        segmented: true,
        options: [
          { label: "S", value: "s", active: true },
          { label: "X", value: "x" },
          { label: "Ka", value: "ka" },
        ],
      },
      {
        id: "region",
        type: "custom",
        render: () => (
          <HudBadge variant="default" className="text-xs">
            Region Set: Polar
          </HudBadge>
        ),
        width: "full",
      },
    ],
  },
]

const COMPARE_PANEL_LEFT: HudCompareSide = {
  title: "Orbital Relay",
  subtitle: "L2 node",
  value: "8.2 k/s",
  badges: [{ label: "Primary", variant: "default" }],
  description:
    "Static link to lunar surface analytics with prioritized telemetry relay.",
}

const COMPARE_PANEL_RIGHT: HudCompareSide = {
  title: "Surface Ops",
  subtitle: "Field cluster",
  value: "5.4 k/s",
  badges: [{ label: "Field", variant: "outline" }],
  description:
    "Dynamic compute nodes distributing AI responses across ground teams.",
}

const COMPARE_PANEL_METRICS: HudCompareMetric[] = [
  {
    id: "cmp-1",
    label: "Latency",
    left: "32ms",
    right: "44ms",
    emphasis: "left",
  },
  {
    id: "cmp-2",
    label: "Reliability",
    left: "99.9%",
    right: "99.2%",
    emphasis: "left",
  },
  {
    id: "cmp-3",
    label: "Burst Limit",
    left: "12 k/s",
    right: "9 k/s",
    emphasis: "right",
  },
]

const STATUS_BAR_ITEMS: StatusItem[] = [
  { label: "Signal", value: "Nominal", status: "success" },
  { label: "Latency", value: "32ms", status: "normal" },
  { label: "Incidents", value: "2", status: "warning" },
  { label: "Cooldown", value: "00:42", status: "critical" },
]

function AiDiagnosticsDemo() {
  const [selectedModel, setSelectedModel] = React.useState(
    AI_MODELS_DATA[0]?.id ?? "",
  )

  return (
    <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] w-full max-w-5xl mx-auto">
      <div className="space-y-6">
        <div className="flex flex-wrap items-center gap-3">
          <HudAiStatus status="online" size="lg" showIcon showPulse corners />
          <HudAiStatus status="processing" size="md" corners />
          <HudAiStatus status="idle" size="sm" corners />
          <HudAiStatus status="error" size="sm" corners />
        </div>
        <HudAiMetrics metrics={AI_METRICS_DATA} columns={2} animated />
        <HudAiThinking
          variant="scan"
          message="Triangulating signal drift..."
          icon="cpu"
          corners
          glow
        />
      </div>
      <div className="space-y-6">
        <HudAiModelSelector
          models={AI_MODELS_DATA}
          value={selectedModel}
          onValueChange={setSelectedModel}
          glow
          corners
        />
        <HudAiTokenUsage
          used={TOKEN_USAGE_SAMPLE.used}
          limit={TOKEN_USAGE_SAMPLE.limit}
          glow
          corners
        />
        <HudAiStreamingText
          text={AI_STREAM_TEXT}
          className="text-xs uppercase tracking-[0.3em] text-white/70 leading-relaxed"
        />
      </div>
    </div>
  )
}

function FeedbackShowcase() {
  return (
    <div className="grid gap-6 lg:grid-cols-2 w-full max-w-5xl mx-auto">
      <div className="space-y-4">
        <HudAlert variant="default" title="Telemetry Sync" />
        <HudAlert variant="default" title="Cooling Cycle" />
        <div className="space-y-3">
          <HudCallout
            variant="line"
            label="NEURAL NET"
            sublabel="confidence 92%"
            lineLength={140}
          />
          <HudCallout
            variant="box"
            label="Spectral Analysis"
            sublabel="Channel 4B stabilized"
            value="84%"
            showGlow
          />
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <HudBadge variant="default">Signal Locked</HudBadge>
          <HudBadge variant="outline">Mono Surface</HudBadge>
          <HudLabel variant="accent" corners>
            Mission // 07
          </HudLabel>
        </div>
        <HudNotification
          variant="success"
          position="top-left"
          duration={0}
          className="relative w-full"
          title="Update Applied"
          description="HUD firmware 3.2 deployed across fleet."
        />
      </div>
      <div className="space-y-4">
        <HudTicket
          variant="accent"
          size="md"
          title="ACCESS GRANTED"
          subtitle="CONTROL FLOOR"
          price="LEVEL 3"
          animated={false}
        />
        <HudLanyard
          name="Carter Tyra"
          title="Navigation Architect"
          mainText="SAUCE"
          subtitle="HUD SYSTEMS"
          date="13:07 UTC"
          footer="CLEARANCE // A-12"
          animated={false}
          particleEffect
          className="mx-auto"
        />
      </div>
    </div>
  )
}

function FormControlsDemo() {
  const [selectValue, setSelectValue] = React.useState("online")
  const [comboboxValue, setComboboxValue] = React.useState("alpha")
  const [switchChecked, setSwitchChecked] = React.useState(true)
  const [colorValue, setColorValue] = React.useState("#0a0a0a")
  const [timeValue, setTimeValue] = React.useState("14:20")
  const [calendarValue, setCalendarValue] = React.useState<Date | undefined>(
    new Date(),
  )
  const [chatMessages, setChatMessages] = React.useState<string[]>([
    "Control to Relay Seven: calibrate dish 2B.",
  ])

  const handleChatSubmit = (message: string) => {
    setChatMessages((prev) => [...prev, message])
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[1fr_1fr] w-full max-w-5xl mx-auto">
      <div className="space-y-5">
        <div className="grid gap-3">
          <HudLabel htmlFor="mission-name" variant="accent" corners>
            Mission Name
          </HudLabel>
          <HudInput id="mission-name" placeholder="Atlas Relay" />
          <HudTextarea placeholder="Add contextual notes..." />
          <HudSelect value={selectValue} onValueChange={setSelectValue} />
          <HudCombobox
            options={[
              { value: "alpha", label: "Alpha Cluster" },
              { value: "beta", label: "Beta Cluster" },
              { value: "gamma", label: "Gamma Cluster" },
            ]}
            value={comboboxValue}
            onValueChange={setComboboxValue}
            placeholder="Select cluster"
          />
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <HudCheckbox defaultChecked />
          <HudRadio
            name="channel"
            value="secure"
            label="Secure Feed"
            defaultChecked
          />
          <HudRadio name="channel" value="public" label="Public Feed" />
        </div>

        <div className="flex items-center justify-between gap-4">
          <HudSwitch
            defaultChecked
            checked={switchChecked}
            onCheckedChange={setSwitchChecked}
          />
          <HudSlider
            defaultValue={[60]}
            min={0}
            max={100}
          />
        </div>

        <HudColorPicker value={colorValue} onValueChange={setColorValue} />

        <HudCodeBlock
          language="ts"
          code={`const uplink = await establishLink({ region: "${comboboxValue}" })
if (!uplink.secure) calibrate(uplink)
return uplink.metrics`}
        />
      </div>

      <div className="space-y-5">
        <div className="flex gap-3">
          <HudTimePicker value={timeValue} onValueChange={setTimeValue} />
          <HudCalendar
            selected={calendarValue ? { from: calendarValue, to: calendarValue } : undefined}
            onSelect={setCalendarValue}
            buttonVariant="default"
            className="w-full"
          />
        </div>

        <HudFileUpload multiple maxSize={5 * 1024 * 1024} accept=".log,.json" />

        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <HudKbd key="Ctrl+Shift+L"/>
            <span className="text-xs font-mono text-white/60 uppercase tracking-[0.3em]">
              toggle live trace
            </span>
          </div>
          <HudKeyboard className="max-w-full overflow-x-auto" />
        </div>

        <div className="space-y-3 rounded-lg border border-white/10 bg-black/40 p-4">
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {chatMessages.map((message, index) => (
              <HudChatMessage
                key={index}
                role={index % 2 === 0 ? "system" : "assistant"}
                content={message}
              />
            ))}
          </div>
          <HudChatInput
            placeholder="Transmit control directive..."
            onSubmit={handleChatSubmit}
            glow
          />
        </div>
      </div>
    </div>
  )
}

function CommandAndNavigationDemo() {
  const [commandOpen, setCommandOpen] = React.useState(false)
  const [page, setPage] = React.useState(2)

  return (
    <div className="space-y-6 w-full max-w-5xl mx-auto">
      <HudNavbar
        logo={<HudBadge variant="default">SauceUI</HudBadge>}
        items={[
          { label: "Overview", href: "#", active: true },
          { label: "Missions", href: "#" },
          { label: "Logs", href: "#" },
        ]}
        actions={<HudButton variant="destructive">Deploy</HudButton>}
      />

      <div className="flex flex-wrap items-center gap-4">
        <HudButton onClick={() => setCommandOpen(true)} variant="destructive">
          Command Palette
        </HudButton>
        <HudDropdown
          corners
          trigger={<HudButton variant="outline">Quick Actions</HudButton>}
          items={[
            { label: "Ping cluster", onClick: () => void 0 },
            { label: "Sync logs", onClick: () => void 0 },
            { label: "Lock console", onClick: () => void 0 },
          ]}
        />
        <HudPopover>
          <HudPopoverTrigger>Open</HudPopoverTrigger>
          <HudPopoverContent>
            Place content for the popover here.
          </HudPopoverContent>
        </HudPopover>
      </div>

      <HudSeparator className="border-white/10" />

      <div className="flex flex-wrap items-center gap-6">
        <HudPagination className="font-mono tracking-[-0.03em] text-foreground-secondary uppercase" />

        <HudContextMenu>
          <div className="rounded border border-white/10 bg-black/40 px-4 py-3 text-xs font-mono uppercase tracking-[0.3em] text-white/60">
            Right-click for context controls
          </div>
        </HudContextMenu>
      </div>

      <HudCommand onChange={() => setCommandOpen(true)} />
    </div>
  )
}

function ChartShowcase() {
  return (
    <div className="space-y-6 w-full max-w-5xl mx-auto">
      <div className="grid gap-6 lg:grid-cols-2">
        <HudAreaChart
          data={CHART_TIME_SERIES}
          series={CHART_AREA_SERIES}
          xAxisKey="time"
          height={260}
          glowEffect
        />
        <HudBarChart
          data={CHART_TIME_SERIES}
          series={CHART_BAR_SERIES}
          xAxisKey="time"
          height={260}
          orientation="vertical"
          glowEffect
        />
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <HudLineChart
          data={CHART_TIME_SERIES}
          series={CHART_LINE_SERIES}
          xAxisKey="time"
          height={260}
          glowEffect
          showDots={false}
        />
        <HudCompositeChart
          data={CHART_TIME_SERIES}
          areas={CHART_AREA_SERIES.slice(0, 1)}
          bars={CHART_BAR_SERIES.slice(1)}
          lines={CHART_LINE_SERIES}
          xAxisKey="time"
          height={260}
          showLegend
          glowEffect
        />
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        <HudDonutChart data={DONUT_DATA} size={200} showTotal glow corners />
        <HudRadarChart
          data={RADAR_DATA}
          series={RADAR_SERIES}
          angleKey="category"
          size={240}
          glowEffect
        />
        <HudRadialChart
          data={RADIAL_DATA}
          dataKey="value"
          size={240}
          showValue
          glowEffect
        />
      </div>
    </div>
  )
}

function DataSystemsShowcase() {
  const logEntries = [
    {
      id: "log-1",
      timestamp: "13:05:22",
      level: "info" as const,
      message: "Sync complete",
      source: "uplink-2a",
    },
    {
      id: "log-2",
      timestamp: "13:05:24",
      level: "warn" as const,
      message: "Packet loss detected",
      source: "relay-5d",
    },
    {
      id: "log-3",
      timestamp: "13:05:31",
      level: "debug" as const,
      message: "Adjusting gain by +2.4dB",
      source: "ops",
    },
  ]

  const statCards = [
    {
      title: "Signal Strength",
      value: "+18%",
      change: { value: "+3.2%", trend: "up" as const },
      subtitle: "uplink",
    },
    {
      title: "Bandwidth",
      value: "11.2Gbps",
      change: { value: "+420 Mbps", trend: "up" as const },
      subtitle: "mesh",
    },
    {
      title: "Incidents",
      value: "02",
      change: { value: "-1", trend: "down" as const },
      subtitle: "last hour",
    },
  ]

  return (
    <div className="space-y-6 w-full max-w-5xl mx-auto">
      <HudStatusBar items={STATUS_BAR_ITEMS} />

      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6">
          <HudCryptoCard
            symbol="ETH"
            name="Ether"
            price={3285.56}
            change={24.32}
            changePercent={3.42}
            volume={540000000}
            marketCap={394000000000}
            sparklineData={SPARKLINE_DEMO_DATA}
            glow
          />
          <HudPortfolioSummary
            totalValue={8945321.23}
            totalChange={18435.6}
            totalChangePercent={2.14}
            holdings={PORTFOLIO_HOLDINGS}
          />
          <div className="grid gap-4 md:grid-cols-3">
            {statCards.map((card) => (
              <HudStatCard key={card.title} {...card} corners scanline />
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <HudPriceTicker items={PRICE_TICKER_ITEMS} glow pauseOnHover />
          <HudOrderBook
            bids={ORDER_BOOK_BIDS_SAMPLE}
            asks={ORDER_BOOK_ASKS_SAMPLE}
            currentPrice={3285.9}
            glow
          />
          <HudWatchlist items={WATCHLIST_ITEMS_SAMPLE} showVolume />
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6">
          <HudComparePanel
            title="Network Comparison"
            description="Evaluate relay vs. surface nodes."
            left={COMPARE_PANEL_LEFT}
            right={COMPARE_PANEL_RIGHT}
            metrics={COMPARE_PANEL_METRICS}
            dividerLabel="Sync"
          />
          <HudFilterPanel
            title="Signal Filters"
            description="Adjust live feeds."
            sections={FILTER_PANEL_SECTIONS}
            onReset={() => void 0}
          />
        </div>
        <div className="space-y-6">
          <HudProductGrid products={PRODUCT_GRID_ITEMS} columns={3} glow />
          <HudDataGrid data={DATA_GRID_ROWS} columns={DATA_GRID_COLUMNS} />
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <HudLogViewer entries={logEntries} height={260} />
        <HudTaskBoard
          columns={TASK_BOARD_COLUMNS}
          tasks={TASK_BOARD_TASKS}
          height={320}
        />
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <HudTeamSelector teams={TEAM_OPTIONS} showAddTeam={false} />
        <HudTreeView
          data={TREE_DATA}
          defaultExpanded={["root", "telemetry"]}
          className="max-h-64"
        />
      </div>
    </div>
  )
}

function LayoutShowcase() {
  const [modalOpen, setModalOpen] = React.useState(false)

  return (
    <div className="space-y-6 w-full max-w-5xl mx-auto">
      <HudContainer label="HUD CONTAINER" glowEffect className="space-y-4">
        <div className="grid gap-4 md:grid-cols-2">
          <HudCard className="bg-black/50">
            <div className="p-5 space-y-2">
              <h3 className="text-xs font-mono uppercase tracking-[0.4em] text-white/60">
                Telemetry Packet
              </h3>
              <p className="text-2xl font-mono uppercase tracking-[-0.03em] text-white">
                Delta · 07
              </p>
              <p className="text-xs font-mono text-white/50 uppercase tracking-[0.3em]">
                handshake confirmed · uplink stable
              </p>
            </div>
          </HudCard>
          <HudPattern
            variant="wireframe-sphere"
            color="cyan"
            size="lg"
            glow
            className="mx-auto"
          />
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <HudScrollArea className="h-40 border border-white/10 bg-black/40 p-4">
            <div className="space-y-2 text-xs font-mono text-white/70">
              {Array.from({ length: 12 }).map((_, index) => (
                <p key={index}>
                  [LOG] Node {index + 1} → Sync {80 + index * 2}%
                </p>
              ))}
            </div>
          </HudScrollArea>
          <div className="flex flex-col gap-3">
            <HudSkeleton height={18} variant="shimmer" />
            <HudSkeleton height={18} variant="shimmer" width="80%" />
            <HudSkeleton height={18} variant="shimmer" width="65%" />
            <HudImage
              src="/sauce.png"
              alt="Sauce UI"
              variant="framed"
              size="sm"
              corners
              overlay
              scanlines
              glow
              className="mx-auto"
            />
          </div>
        </div>

        <HudResizablePanel
          defaultSize={55}
          minSize={30}
          className="border border-white/10 bg-black/30"
          children={[
            <div
              key="left"
              className="p-4 space-y-2 text-xs font-mono text-white/60"
            >
              <p className="uppercase tracking-[0.3em] text-white/30">
                Channel Alpha
              </p>
              <p>
                Signal integrity holding at 98.4% with minor variance on the
                north arc.
              </p>
            </div>,
            <div
              key="right"
              className="p-4 space-y-2 text-xs font-mono text-white/60"
            >
              <p className="uppercase tracking-[0.3em] text-white/30">
                Channel Beta
              </p>
              <p>
                Queue length steady. Dispatching compression routine for backlog
                packets.
              </p>
            </div>,
          ]}
        />

        <HudDottedBackground
          density="dense"
          color="hud-accent"
          className="h-32 bg-black/40 flex items-center justify-center text-xs font-mono uppercase tracking-[0.3em] text-white/50"
        ></HudDottedBackground>

        <div className="flex flex-wrap items-center gap-3">
          <HudButton variant="outline" onClick={() => setModalOpen(true)}>Open modal</HudButton>
          <HudDock
            className="relative ml-auto"
            items={[
              {
                label: "Logs",
                icon: <span className="text-xs font-mono">LG</span>,
                active: true,
              },
              {
                label: "Scan",
                icon: <span className="text-xs font-mono">SC</span>,
              },
              {
                label: "Map",
                icon: <span className="text-xs font-mono">MP</span>,
              },
            ]}
          />
        </div>
      </HudContainer>

      <HudModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Modal Surface"
        footer={
          <div className="flex justify-end gap-2">
            <HudButton variant="outline" onClick={() => setModalOpen(false)}>
              Cancel
            </HudButton>
            <HudButton
              variant="destructive"
              onClick={() => setModalOpen(false)}
            >
              Confirm
            </HudButton>
          </div>
        }
      >
        <p className="text-xs font-mono uppercase tracking-[0.3em] text-white/70">
          Modal content ready for HUD deployment.
        </p>
      </HudModal>
    </div>
  )
}

function SidebarVariantsShowcase() {
  const [floatingOpen, setFloatingOpen] = React.useState(false)

  const sidebarSections = [
    {
      id: "ops",
      title: "Operations",
      defaultOpen: true,
      items: [
        { id: "overview", label: "Overview", active: true },
        { id: "telemetry", label: "Telemetry" },
        { id: "routes", label: "Routes" },
      ],
    },
    {
      id: "systems",
      title: "Systems",
      items: [
        { id: "ai", label: "AI Agents" },
        { id: "alerts", label: "Alerts", badge: 3 },
      ],
    },
  ]

  const sidebarWidgets = [
    {
      id: "widget-1",
      title: "Latency",
      type: "metric" as const,
      content: <p className="text-2xl font-mono text-hud-accent">32ms</p>,
      refreshable: true,
    },
    {
      id: "widget-2",
      title: "Packets",
      type: "list" as const,
      content: (
        <ul className="text-xs font-mono text-white/70 space-y-1">
          <li>Alpha Relay · 98%</li>
          <li>Beta Relay · 94%</li>
          <li>Gamma Relay · 91%</li>
        </ul>
      ),
    },
  ]

  const simpleItems = [
    { id: "nav-1", label: "Overview", active: true },
    { id: "nav-2", label: "Analytics" },
    { id: "nav-3", label: "Logs" },
  ]

  const railItems = [
    {
      id: "rail-1",
      label: "Ops",
      icon: <span className="text-xs font-mono">OP</span>,
      active: true,
    },
    {
      id: "rail-2",
      label: "AI",
      icon: <span className="text-xs font-mono">AI</span>,
    },
    {
      id: "rail-3",
      label: "Net",
      icon: <span className="text-xs font-mono">NT</span>,
    },
  ]

  const tabbedTabs = [
    {
      id: "tab-1",
      label: "Summary",
      content: (
        <p className="text-xs font-mono text-white/70">All systems nominal.</p>
      ),
    },
    {
      id: "tab-2",
      label: "Events",
      badge: 4,
      content: (
        <p className="text-xs font-mono text-white/70">
          4 unread events in telemetry queue.
        </p>
      ),
    },
  ]

  const sidebarTreeData = [
    {
      id: "root",
      label: "Network",
      type: "folder" as const,
      children: [
        { id: "uplink", label: "Uplink Stations", type: "file" as const },
        { id: "downlink", label: "Downlink Buffers", type: "file" as const },
      ],
    },
  ]

  return (
    <div className="space-y-6 w-full max-w-5xl mx-auto">
      <div className="grid gap-6 xl:grid-cols-[1fr_1fr]">
        <HudSidebarCommand
          sections={sidebarSections}
          header={
            <span className="text-xs font-mono uppercase tracking-[0.3em] text-white/60">
              Command
            </span>
          }
          footer={
            <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-white/60">
              v1.2
            </span>
          }
        />
        <HudSidebarDashboard widgets={sidebarWidgets} glow="subtle" />
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <div className="space-y-3">
          <HudButton
            variant="outline"
            onClick={() => setFloatingOpen((prev) => !prev)}
            className="w-full"
          >
            {floatingOpen ? "Close Floating Sidebar" : "Open Floating Sidebar"}
          </HudButton>
          <HudSidebarFloating
            items={simpleItems.map((item) => ({
              ...item,
              icon: <span className="text-xs font-mono">∴</span>,
            }))}
            header={
              <span className="text-xs font-mono uppercase tracking-[0.3em] text-white/60">
                Floating
              </span>
            }
            open={floatingOpen}
            onOpenChange={setFloatingOpen}
            backdrop={false}
            className="relative h-[320px]"
          />
        </div>
        <HudSidebarMinimal items={simpleItems} highlightActive />
        <HudSidebarRail
          items={railItems}
          header={<span className="text-xs font-mono text-white/60">Rail</span>}
        />
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <HudSidebarTabbed tabs={tabbedTabs} defaultTab="tab-1" glow="subtle" />
        <HudSidebarTree
          data={sidebarTreeData}
          defaultExpanded={["root"]}
          glow="subtle"
        />
      </div>
    </div>
  )
}

function MiscUtilitiesShowcase() {
  const [cursorActive, setCursorActive] = React.useState(false)

  React.useEffect(() => {
    if (!cursorActive) return
    const timeout = setTimeout(() => setCursorActive(false), 2000)
    return () => clearTimeout(timeout)
  }, [cursorActive])

  const timelineEvents = [
    { date: "00", intensity: 0.2 },
    { date: "04", intensity: 0.45 },
    { date: "08", intensity: 0.7 },
    { date: "12", intensity: 0.55 },
    { date: "16", intensity: 0.9 },
    { date: "20", intensity: 0.65 },
  ]

  return (
    <div className="grid gap-6 xl:grid-cols-3 w-full max-w-5xl mx-auto">
      <div className="space-y-4">
        <HudGeometricIcon
          variant="wireframe-cube"
          size="lg"
          glow="medium"
          color="cyan"
        />
        <HudReticle size={160} />
        <HudTimeline events={timelineEvents} />
        <HudClock />
      </div>
      <div className="space-y-4">
        <HudScanner
          size={200}
          detected={[
            { x: 30, y: 20, label: "A1" },
            { x: 65, y: 70, label: "B4" },
          ]}
        />
        <HudRegionMap region="usa" marker={{ x: 60, y: 40, label: "Relay" }} />
        <HudButton variant="outline" onClick={() => setCursorActive(true)}>
          Activate HUD Cursor
        </HudButton>
      </div>
      <div className="space-y-4">
        <HudWaveform data={WAVEFORM_DEMO_DATA} />
        <HudCursor enabled={cursorActive} variant="crosshair" glow />
      </div>
    </div>
  )
}

export default function Home() {
  const showcases = React.useMemo<Showcase[]>(() => {
    const sections: Showcase[] = [
      {
        id: "hud-sidebar",
        label: "HUD Sidebar",
        description: "The navigation sidebar used across SauceUI surfaces.",
        openInV0Name: "hud-sidebar",
        category: "Navigation & Layout",
        heightClass: "min-h-[360px]",
        content: (
          <div className="flex w-full justify-center">
            <HudSidebar
              header={
                <span className="text-xs font-mono uppercase tracking-[-0.03em]">
                  Systems
                </span>
              }
              footer={
                <span className="text-[11px] font-mono uppercase tracking-[-0.03em] text-muted-foreground">
                  Status: Stable
                </span>
              }
              defaultCollapsed
              items={[
                { label: "Overview", href: "#", active: true },
                { label: "Operations", href: "#" },
                { label: "Logs", href: "#" },
                { label: "Deployments", href: "#" },
                { label: "Diagnostics", href: "#" },
              ]}
            />
          </div>
        ),
      },
      {
        id: "agent-data-overview",
        label: "Agent Data Overview",
        description: "A mission status overview for field agents.",
        openInV0Name: "agent-data-overview",
        category: "Dashboards & Blocks",
        heightClass: "min-h-[400px]",
        content: <AgentDataOverview />,
      },
      {
        id: "command-center",
        label: "Command Center",
        description: "A control hub for coordinating operations.",
        openInV0Name: "command-center",
        category: "Dashboards & Blocks",
        heightClass: "min-h-[500px]",
        content: <CommandCenter />,
      },
      {
        id: "data-analysis-panel",
        label: "Data Analysis Panel",
        description: "A data visualization surface with live metrics.",
        openInV0Name: "data-analysis-panel",
        category: "Dashboards & Blocks",
        heightClass: "min-h-[400px]",
        content: <DataAnalysisPanel />,
      },
      {
        id: "mission-analytics-dashboard",
        label: "Mission Analytics Dashboard",
        description: "A dashboard for reviewing mission analytics.",
        openInV0Name: "mission-analytics-dashboard",
        category: "Dashboards & Blocks",
        heightClass: "min-h-[400px]",
        content: <MissionAnalyticsDashboard />,
      },
      {
        id: "hud-notification-center",
        label: "Notification Center",
        description: "A centralized feed for alerts and system events.",
        openInV0Name: "hud-notification-center",
        category: "System Panels",
        heightClass: "min-h-[400px]",
        content: (
          <HudNotificationCenter
            notifications={[
              {
                id: "1",
                title: "System Uplink Secured",
                description: "All nodes authenticated successfully.",
              },
              {
                id: "2",
                title: "Telemetry Sync",
                description:
                  "New telemetry packets received from satellite A5.",
              },
              {
                id: "3",
                title: "Maintenance Window",
                description: "Subsystem QZ scheduled for service at 1900Z.",
              },
            ]}
          />
        ),
      },
      {
        id: "hud-orb",
        label: "Orb",
        description: "A circular progress indicator with a gradient effect.",
        openInV0Name: "hud-orb",
        category: "Visual Elements",
        heightClass: "min-h-[400px]",
        content: <OrbDemo />,
      },
      {
        id: "hud-accordion",
        label: "Accordion",
        description:
          "A vertically stacked set of panels, only one of which can be expanded at a time.",
        openInV0Name: "hud-accordion",
        category: "UI Primitives",
        heightClass: "min-h-[400px]",
        content: <HudAccordion type="single" collapsible />,
        items: [
          {
            label: "Accordion Item 1",
            onClick: () => console.log("Accordion Item 1"),
          },

          {
            label: "Accordion Item 2",
            onClick: () => console.log("Accordion Item 2"),
          },
        ],
      },
      {
        id: "hud-ai-actions",
        label: "AI Actions",
        description: "A actions interface with AI capabilities.",
        openInV0Name: "hud-ai-actions",
        category: "AI Suite",
        heightClass: "min-h-[400px]",
        content: <HudAiActionsDemo />,
      },
      {
        id: "hud-ai-chatbot",
        label: "AI Chatbot",
        description: "A chatbot interface with AI capabilities.",
        openInV0Name: "hud-ai-chatbot",
        category: "AI Suite",
        heightClass: "min-h-[400px]",
        content: <HudAiChatbotDemo />,
      },
      {
        id: "hud-ai-code-block-dark",
        label: "AI Code Block Dark",
        description: "A code block interface with AI capabilities.",
        openInV0Name: "hud-ai-code-block-dark",
        category: "AI Suite",
        heightClass: "min-h-[400px]",
        content: <HudAiCodeBlockDarkDemo />,
      },
      {
        id: "hud-ai-conversation",
        label: "AI Conversation",
        description: "A conversation interface with AI capabilities.",
        openInV0Name: "hud-ai-conversation",
        category: "AI Suite",
        heightClass: "min-h-[400px]",
        content: <HudAiConversationDemo />,
      },
      {
        id: "hud-ai-sources",
        label: "AI Sources",
        description: "A sources interface with AI capabilities.",
        openInV0Name: "hud-ai-sources",
        category: "AI Suite",
        heightClass: "min-h-[400px]",
        content: <HudAiSourcesDemo />,
      },
      {
        id: "hud-ai-tool",
        label: "AI Tool",
        description: "A tool interface with AI capabilities.",
        openInV0Name: "hud-ai-tool",
        category: "AI Suite",
        heightClass: "min-h-[400px]",
        content: <HudAiToolDemo />,
      },
      {
        id: "hud-ai-tool-output-available",
        label: "AI Tool Output Available",
        description: "A tool output available interface with AI capabilities.",
        openInV0Name: "hud-ai-tool-output-available",
        category: "AI Suite",
        heightClass: "min-h-[400px]",
        content: <HudAiToolOutputAvailableDemo />,
      },
      {
        id: "hud-ai-tool-output-error",
        label: "AI Tool Output Error",
        description: "A tool output error interface with AI capabilities.",
        openInV0Name: "hud-ai-tool-output-error",
        category: "AI Suite",
        heightClass: "min-h-[400px]",
        content: <HudAiToolOutputErrorDemo />,
      },
      {
        id: "hud-ai-tool-input-streaming",
        label: "AI Tool Input Streaming",
        description: "A tool input streaming interface with AI capabilities.",
        openInV0Name: "hud-ai-tool-input-streaming",
        category: "AI Suite",
        heightClass: "min-h-[400px]",
        content: <HudAiToolInputStreamingDemo />,
      },
      {
        id: "hud-ai-tool-input",
        label: "AI Tool Input",
        description: "A tool input interface with AI capabilities.",
        openInV0Name: "hud-ai-tool-input",
        category: "AI Suite",
        heightClass: "min-h-[400px]",
        content: <HudAiToolInputDemo />,
      },
      {
        id: "hud-ai-workflow",
        label: "AI Workflow",
        description: "A workflow interface with AI capabilities.",
        openInV0Name: "hud-ai-workflow",
        category: "AI Suite",
        heightClass: "min-h-[400px]",
        content: <HudAiWorkflowDemo />,
      },
      {
        id: "hud-artifacts",
        label: "Artifacts",
        description: "A artifacts interface with AI capabilities.",
        openInV0Name: "hud-artifacts",
        category: "AI Suite",
        heightClass: "min-h-[400px]",
        content: <HudArtifactsDemo />,
      },
      {
        id: "hud-ai-chain-of-thought",
        label: "AI Chain of Thought",
        description: "A chain of thought interface with AI capabilities.",
        openInV0Name: "hud-ai-chain-of-thought",
        category: "AI Suite",
        heightClass: "min-h-[400px]",
        content: <HudAiChainOfThoughtDemo />,
      },
      {
        id: "hud-ai-reasoning",
        label: "AI Reasoning",
        description: "A reasoning interface with AI capabilities.",
        openInV0Name: "hud-ai-reasoning",
        category: "AI Suite",
        heightClass: "min-h-[400px]",
        content: <HudAiReasoningDemo />,
      },
      {
        id: "hud-ai-v0-clone",
        label: "AI V0 Clone",
        description: "A v0 clone interface with AI capabilities.",
        openInV0Name: "hud-ai-v0-clone",
        category: "AI Suite",
        heightClass: "min-h-[400px]",
        content: <HudV0CloneDemo />,
      },
      {
        id: "hud-ai-chat",
        label: "AI Chat",
        description: "A chat interface with AI capabilities.",
        openInV0Name: "hud-ai-chat",
        category: "AI Suite",
        heightClass: "min-h-[400px]",
        content: (
          <HudAiChat messages={[]} onSendMessage={() => {}} isLoading={false} />
        ),
      },
      {
        id: "hud-ai-chat-multiple",
        label: "AI Chat Multiple",
        description: "A chat interface with AI capabilities.",
        openInV0Name: "hud-ai-chat-multiple",
        category: "AI Suite",
        heightClass: "min-h-[400px]",
        content: (
          <HudAiChat messages={[]} onSendMessage={() => {}} isLoading={false} />
        ),
      },
      {
        id: "hud-chat-interface",
        label: "Chat Interface",
        description: "A chat interface with AI capabilities.",
        openInV0Name: "hud-chat-interface",
        category: "AI Suite",
        heightClass: "min-h-[400px]",
        content: (
          <HudChatInterface
            messages={[]}
            onSendMessage={() => {}}
            loading={false}
          />
        ),
      },
      {
        id: "hud-ai-suite",
        label: "AI Diagnostics",
        description:
          "AI status indicators, thinking animations, metrics, and model selection.",
        openInV0Name: "hud-ai-status",
        category: "AI Suite",
        heightClass: "min-h-[420px]",
        content: <AiDiagnosticsDemo />,
      },
      {
        id: "hud-breadcrumb",
        label: "Breadcrumb",
        description: "A breadcrumb navigation with custom separators.",
        openInV0Name: "hud-breadcrumb",
        category: "Navigation & Controls",
        heightClass: "min-h-[400px]",
        content: <HudBreadcrumb />,
      },
      {
        id: "hud-button-group",
        label: "Button Group",
        description: "A button group with HUD styling.",
        openInV0Name: "hud-button-group",
        category: "Navigation & Controls",
        heightClass: "min-h-[400px]",
        content: (
          <HudButtonGroup aria-label="Button group">
            <HudButton>Button 1</HudButton>
            <HudButton>Button 2</HudButton>
          </HudButtonGroup>
        ),
        items: [
          {
            label: "Button Group Item 1",
            onClick: () => console.log("Button Group Item 1"),
          },
          {
            label: "Button Group Item 2",
            onClick: () => console.log("Button Group Item 2"),
          },
          {
            label: "Button Group Item 3",
            onClick: () => console.log("Button Group Item 3"),
          },
        ],
      },
      {
        id: "hud-tabs",
        label: "Tabs",
        description: "A tabbed interface with content panels.",
        openInV0Name: "hud-tabs",
        category: "Navigation & Controls",
        heightClass: "min-h-[400px]",
        content: <HudTabs>
          <HudTabsList>
            <HudTabsTrigger value="tab-1">Tab 1</HudTabsTrigger>
            <HudTabsTrigger value="tab-2">Tab 2</HudTabsTrigger>
            <HudTabsTrigger value="tab-3">Tab 3</HudTabsTrigger>
          </HudTabsList>
          <HudTabsContent value="tab-1">Tab 1 content</HudTabsContent>
          <HudTabsContent value="tab-2">Tab 2 content</HudTabsContent>
          <HudTabsContent value="tab-3">Tab 3 content</HudTabsContent>
        </HudTabs>,
        items: [
          {
            label: "tab-1",
            onClick: () => console.log("tab-1"),
          },
          {
            label: "tab-2",
            onClick: () => console.log("tab-2"),
          },
          {
            label: "tab-3",
            onClick: () => console.log("tab-3"),
          },
        ],
      },
      {
        id: "hud-tooltip",
        label: "Tooltip",
        description: "A tooltip with custom positioning.",
        openInV0Name: "hud-tooltip",
        category: "Navigation & Controls",
        heightClass: "min-h-[400px]",
        content: (
          <HudTooltip>
            <p>Tooltip</p>
          </HudTooltip>
        ),
        items: [
          {
            label: "Tooltip 1",
            onClick: () => console.log("Tooltip 1"),
          },
          {
            label: "Tooltip 2",
            onClick: () => console.log("Tooltip 2"),
          },
        ],
      },
      {
        id: "hud-feedback-suite",
        label: "Feedback Components",
        description:
          "Alerts, callouts, notifications, badges, labels, and identity elements.",
        openInV0Name: "hud-alert",
        category: "Feedback & Alerts",
        heightClass: "min-h-[420px]",
        content: <FeedbackShowcase />,
      },
      {
        id: "hud-dropdown",
        label: "Dropdown",
        description: "A dropdown menu with items.",
        openInV0Name: "hud-dropdown",
        category: "Navigation & Controls",
        heightClass: "min-h-[400px]",
        content: (
          <HudDropdown
            items={[]}
            trigger={<HudButton variant="outline">Dropdown</HudButton>}
          />
        ),
        items: [
          {
            label: "Dropdown Item 1",
            onClick: () => console.log("Dropdown Item 1"),
          },
          {
            label: "Dropdown Item 2",
            onClick: () => console.log("Dropdown Item 2"),
          },
        ],
        labels: {
          x: ["x1", "x2", "x3"],
          y: ["y1", "y2", "y3"],
        },
        cellSize: 10,
      },
      {
        id: "hud-table",
        label: "Table",
        description: "A table with items.",
        openInV0Name: "hud-table",
        category: "Data Displays",
        heightClass: "min-h-[400px]",
        content: <HudTable>
          <HudTableHeader>
            <HudTableHead>Table Item 1</HudTableHead>
            <HudTableHead>Table Item 2</HudTableHead>
            <HudTableHead>Table Item 3</HudTableHead>
          </HudTableHeader>
          <HudTableBody>
            <HudTableRow>
              <HudTableCell>Table Item 1</HudTableCell>
              <HudTableCell>Table Item 2</HudTableCell>
              <HudTableCell>Table Item 3</HudTableCell>
            </HudTableRow>
          </HudTableBody>
        </HudTable>,
        columns: [
          {
            key: "Table Item 1",
            label: "Table Item 1",
            width: "100px",
            onClick: () => console.log("Table Item 1"),
          },
        ],
        labels: {
          x: ["x1", "x2", "x3"],
          y: ["y1", "y2", "y3"],
        },
        cellSize: 10,
      },
      {
        id: "hud-form-controls",
        label: "Form Controls",
        description:
          "Input primitives, selectors, sliders, pickers, and chat controls.",
        openInV0Name: "hud-input",
        category: "Form Elements",
        heightClass: "min-h-[520px]",
        content: <FormControlsDemo />,
      },
      {
        id: "hud-avatar",
        label: "Avatar",
        description: "A avatar with items.",
        openInV0Name: "hud-avatar",
        category: "UI Primitives",
        heightClass: "min-h-[400px]",
        content: <HudAvatar />,
        labels: {
          x: ["x1", "x2", "x3"],
          y: ["y1", "y2", "y3"],
        },
        cellSize: 10,
      },
      {
        id: "hud-grid",
        label: "Grid",
        description: "A grid with items.",
        openInV0Name: "hud-grid",
        category: "UI Primitives",
        heightClass: "min-h-[400px]",
        content: <HudGrid />,
        labels: {
          x: ["x1", "x2", "x3"],
          y: ["y1", "y2", "y3"],
        },
        cellSize: 10,
      },
      {
        id: "hud-popover",
        label: "Popover",
        description: "A popover with items.",
        openInV0Name: "hud-popover",
        category: "Navigation & Controls",
        heightClass: "min-h-[400px]",
        content: <HudPopoverDemo />,
      },
      {
        id: "hud-progress",
        label: "Progress",
        description: "A progress with items.",
        openInV0Name: "hud-progress",
        category: "Data Visualization",
        heightClass: "min-h-[400px]",
        content: <HudProgress value={50} />,
        labels: {
          x: ["x1", "x2", "x3"],
          y: ["y1", "y2", "y3"],
        },
        cellSize: 10,
      },
      {
        id: "hud-meter",
        label: "Meter",
        description: "A meter with items.",
        openInV0Name: "hud-meter",
        category: "Data Visualization",
        heightClass: "min-h-[400px]",
        content: <HudMeter value={50} />,
        labels: {
          x: ["x1", "x2", "x3"],
          y: ["y1", "y2", "y3"],
        },
        cellSize: 10,
      },
      {
        id: "hud-gauge",
        label: "Gauge",
        description: "A gauge with items.",
        openInV0Name: "hud-gauge",
        category: "Data Visualization",
        heightClass: "min-h-[400px]",
        content: <HudGauge value={50} />,
        labels: {
          x: ["x1", "x2", "x3"],
          y: ["y1", "y2", "y3"],
        },
        cellSize: 10,
      },
      {
        id: "hud-sparkline",
        label: "Sparkline",
        description: "A sparkline with items.",
        openInV0Name: "hud-sparkline",
        category: "Data Visualization",
        heightClass: "min-h-[400px]",
        content: <HudSparkline data={SPARKLINE_DEMO_DATA} trend="up" />,
        labels: {
          x: ["x1", "x2", "x3"],
          y: ["y1", "y2", "y3"],
        },
        cellSize: 10,
      },
      {
        id: "hud-heatmap",
        label: "Heatmap",
        description: "A heatmap with items.",
        openInV0Name: "hud-heatmap",
        category: "Data Visualization",
        heightClass: "min-h-[400px]",
        content: (
          <HudHeatmap
            data={HEATMAP_DEMO_DATA}
            labels={{
              x: ["01", "02", "03", "04", "05"],
              y: ["North", "East", "Central", "South", "West"],
            }}
            cellSize={36}
          />
        ),
        labels: {
          x: ["x1", "x2", "x3"],
          y: ["y1", "y2", "y3"],
        },
        cellSize: 10,
      },
      {
        id: "hud-terminal",
        label: "Terminal",
        description: "A terminal with items.",
        openInV0Name: "hud-terminal",
        category: "System Panels",
        heightClass: "min-h-[400px]",
        content: <HudTerminal lines={[]} />,
      },
      {
        id: "hud-data-panel",
        label: "Data Panel",
        description: "A data panel with items.",
        openInV0Name: "hud-data-panel",
        category: "System Panels",
        heightClass: "min-h-[400px]",
        content: <HudDataPanel columns={2} fields={[]} />,
      },
      {
        id: "hud-calendar",
        label: "Calendar",
        description: "A calendar with items.",
        openInV0Name: "hud-calendar",
        category: "System Panels",
        heightClass: "min-h-[400px]",
        content: <HudCalendarDemo />,
      },
      {
        id: "hud-combobox",
        label: "Combobox",
        description: "A combobox with items.",
        openInV0Name: "hud-combobox",
        category: "System Panels",
        heightClass: "min-h-[400px]",
        content: <HudComboboxDemo />,
      },
      {
        id: "hud-command",
        label: "Command",
        description: "A command with items.",
        openInV0Name: "hud-command",
        category: "System Panels",
        heightClass: "min-h-[400px]",
        content: <HudCommandDemo />,
      },
      {
        id: "hud-command-panel",
        label: "Command Panel",
        description: "A command panel with items.",
        openInV0Name: "hud-command-panel",
        category: "System Panels",
        heightClass: "min-h-[400px]",
        content: <HudCommandPanel commands={[]} onCommand={() => {}} />,
      },
      {
        id: "hud-context-menu",
        label: "Context Menu",
        description: "A context menu with items.",
        openInV0Name: "hud-context-menu",
        category: "System Panels",
        heightClass: "min-h-[400px]",
        content: <HudContextMenuDemo />,
      },
      {
        id: "hud-drawer",
        label: "Drawer",
        description: "A drawer with items.",
        openInV0Name: "hud-drawer",
        category: "System Panels",
        heightClass: "min-h-[400px]",
        content: <HudDrawerDemo />,
      },
      {
        id: "hud-empty",
        label: "Empty",
        description: "An empty state with items.",
        openInV0Name: "hud-empty",
        category: "System Panels",
        heightClass: "min-h-[400px]",
        content: <HudEmptyDemo />,
      },
      {
        id: "hud-hover-card",
        label: "Hover Card",
        description: "A hover card with items.",
        openInV0Name: "hud-hover-card",
        category: "System Panels",
        heightClass: "min-h-[400px]",
        content: <HudHoverCardDemo />,
      },
      {
        id: "hud-navigation-suite",
        label: "Command & Navigation",
        description:
          "Command palette, dropdowns, pagination, and context controls working together.",
        openInV0Name: "hud-command",
        category: "Navigation & Controls",
        heightClass: "min-h-[420px]",
        content: <CommandAndNavigationDemo />,
      },
      {
        id: "hud-navigation-menu",
        label: "Navigation Menu",
        description: "A navigation menu with items.",
        openInV0Name: "hud-navigation-menu",
        category: "Navigation & Controls",
        heightClass: "min-h-[400px]",
        content: <HudNavigationMenuDemo />,
      },
      {
        id: "hud-sheet",
        label: "Sheet",
        description: "A sheet with items.",
        openInV0Name: "hud-sheet",
        category: "System Panels",
        heightClass: "min-h-[400px]",
        content: <HudSheetDemo />,
      },
      {
        id: "hud-sidebar-demo",
        label: "Sidebar Demo",
        description: "A sidebar with items.",
        openInV0Name: "hud-sidebar-demo",
        category: "Navigation & Controls",
        heightClass: "min-h-[400px] relative",
        content: <HudSidebarDemo />,
      },
      {
        id: "hud-status-bar",
        label: "Status Bar",
        description: "A status bar with items.",
        openInV0Name: "hud-status-bar",
        category: "System Panels",
        heightClass: "min-h-[400px]",
        content: <HudStatusBar items={[]} />,
      },
      {
        id: "hud-waveform",
        label: "Waveform",
        description: "A waveform with items.",
        openInV0Name: "hud-waveform",
        category: "Data Visualization",
        heightClass: "min-h-[400px]",
        content: (
          <HudWaveform data={WAVEFORM_DEMO_DATA} animated={false} height={80} />
        ),
      },
      {
        id: "hud-wireframe",
        label: "Wireframe",
        description: "A wireframe with items.",
        openInV0Name: "hud-wireframe",
        category: "Visual Elements",
        heightClass: "min-h-[400px]",
        content: <HudWireframe />,
      },
      {
        id: "hud-chart-suite",
        label: "Chart Suite",
        description:
          "Area, bar, line, composite, donut, radar, and radial charts working together.",
        openInV0Name: "hud-area-chart",
        category: "Data Visualization",
        heightClass: "min-h-[540px]",
        content: <ChartShowcase />,
      },
      {
        id: "hud-data-systems",
        label: "Data & Trading Systems",
        description:
          "Crypto card, portfolio, product grid, log viewer, task board, and filter panel.",
        openInV0Name: "hud-crypto-card",
        category: "System Panels",
        heightClass: "min-h-[640px]",
        content: <DataSystemsShowcase />,
      },
      {
        id: "hud-layout-lab",
        label: "Layout & Containers",
        description:
          "Containers, cards, resizable panes, scroll areas, skeletons, docks, and modals.",
        openInV0Name: "hud-container",
        category: "Navigation & Layout",
        heightClass: "min-h-[520px]",
        content: <LayoutShowcase />,
      },
      {
        id: "hud-sidebar-variants",
        label: "Sidebar Variants",
        description:
          "Command, dashboard, floating, minimal, rail, tabbed, and tree sidebars.",
        openInV0Name: "hud-sidebar-command",
        category: "Navigation & Layout",
        heightClass: "min-h-[640px]",
        content: <SidebarVariantsShowcase />,
      },
      {
        id: "hud-misc-utilities",
        label: "HUD Utilities",
        description:
          "Scanner, region map, geometric iconography, reticle, timeline, waveform, and cursor.",
        openInV0Name: "hud-scanner",
        category: "Visual Elements",
        heightClass: "min-h-[520px]",
        content: <MiscUtilitiesShowcase />,
      },
      {
        id: "hud-svg-loader",
        label: "SVG Loader",
        description: "A SVG loader with items.",
        openInV0Name: "hud-svg-loader",
        category: "Visual Elements",
        heightClass: "min-h-[400px]",
        content: <HudSvgLoaderDemo />,
      },
    ]

    const seenIds = new Set<string>()
    return sections.map((section) => {
      let uniqueId = section.id
      if (seenIds.has(uniqueId)) {
        let suffix = 1
        while (seenIds.has(`${section.id}-${suffix}`)) {
          suffix += 1
        }
        uniqueId = `${section.id}-${suffix}`
      }
      seenIds.add(uniqueId)

      return uniqueId === section.id ? section : { ...section, id: uniqueId }
    })
  }, [])

  const [activeSection, setActiveSection] = React.useState(
    showcases[0]?.id ?? "",
  )
  const headerRef = React.useRef<HTMLElement>(null)
  const [sidebarStyle, setSidebarStyle] = React.useState<React.CSSProperties>(
    {},
  )

  const handleSectionClick = React.useCallback(
    (sectionId: string) => (event: React.MouseEvent<HTMLAnchorElement>) => {
      event.preventDefault()
      const target = document.getElementById(sectionId)
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" })
      }
      setActiveSection(sectionId)
      window.history.replaceState(null, "", window.location.pathname)
    },
    [],
  )

  React.useEffect(() => {
    if (typeof window === "undefined") return

    const headings = showcases
      .map((section) => document.getElementById(section.id))
      .filter((element): element is HTMLElement => Boolean(element))

    if (headings.length === 0) return

    const initialHash = window.location.hash.replace("#", "")
    if (initialHash) {
      setActiveSection(initialHash)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) =>
            a.boundingClientRect.top > b.boundingClientRect.top ? 1 : -1,
          )

        if (visibleEntries.length > 0) {
          const newActive = visibleEntries[0].target.id
          setActiveSection(newActive)
        }
      },
      {
        rootMargin: "-45% 0px -45% 0px",
        threshold: 0.1,
      },
    )

    headings.forEach((heading) => observer.observe(heading))

    const handleHashChange = () => {
      const hash = window.location.hash.replace("#", "")
      if (hash) {
        setActiveSection(hash)
      }
    }

    window.addEventListener("hashchange", handleHashChange)

    return () => {
      headings.forEach((heading) => observer.unobserve(heading))
      observer.disconnect()
      window.removeEventListener("hashchange", handleHashChange)
    }
  }, [showcases])

  const sidebarGroups = React.useMemo(() => {
    const grouped = showcases.reduce<Record<string, Showcase[]>>(
      (acc, section) => {
        if (!acc[section.category]) {
          acc[section.category] = []
        }
        acc[section.category].push(section)
        return acc
      },
      {},
    )

    return Object.entries(grouped).map(([label, sections]) => ({
      label,
      items: sections.map((section) => ({
        label: section.label,
        href: `#${section.id}`,
        active: section.id === activeSection,
        onClick: handleSectionClick(section.id),
      })),
    }))
  }, [showcases, activeSection, handleSectionClick])

  React.useEffect(() => {
    if (typeof window === "undefined") return

    const headerEl = headerRef.current
    if (!headerEl) return

    const computeDimensions = () => {
      const headerRect = headerEl.getBoundingClientRect()
      const topOffset = Math.max(headerRect.top, 0)
      const availableHeight = Math.max(window.innerHeight - topOffset, 240)

      setSidebarStyle({
        top: `${topOffset}px`,
        height: `${availableHeight}px`,
        maxHeight: `${availableHeight}px`,
      })
    }

    computeDimensions()

    const handleResize = () => computeDimensions()

    window.addEventListener("resize", handleResize)

    let resizeObserver: ResizeObserver | undefined
    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(() => computeDimensions())
      resizeObserver.observe(headerEl)
    }

    return () => {
      window.removeEventListener("resize", handleResize)
      resizeObserver?.disconnect()
    }
  }, [showcases])

  return (
    <div className="mx-auto flex min-h-svh flex-col gap-8 px-2 lg:flex-row pt-[40px]">
      <HudSidebar
        collapsible={false}
        className="hidden lg:flex lg:sticky lg:self-start"
        style={sidebarStyle}
        header={
          <span className="text-xs font-mono uppercase tracking-[-0.03em] text-muted-foreground">
            Components
          </span>
        }
        footer={
          <span className="text-[11px] font-mono uppercase tracking-[-0.03em] text-muted-foreground">
            SauceUI · v1
          </span>
        }
        groups={sidebarGroups}
        variant="default"
      />

      <div className="flex-1 space-y-8 overflow-x-hidden">
        <header ref={headerRef} className="flex flex-col gap-1">
          <h1 className="text-3xl font-mono tracking-[-0.03em] uppercase">
            SauceUI Registry
          </h1>
          <p className="text-muted-foreground font-mono text-xs uppercase tracking-[-0.03em]">
            A custom registry for distributing code using shadcn and a whole
            lotta <span className="text-yellow-500">sauce</span>.
          </p>
        </header>

        <main className="space-y-8">
          {showcases.map((section) => (
            <section
              key={section.id}
              id={section.id}
              className="flex flex-col gap-4 rounded-lg border p-4"
            >
              <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
                <div className="max-w-2xl space-y-3">
                  <h2 className="font-mono uppercase tracking-[-0.03em] text-foreground">
                    {section.label}
                  </h2>
                  <p className="text-[0.7rem] font-mono uppercase tracking-[-0.03em] text-muted-foreground">
                    {section.description}
                  </p>
                </div>
                <OpenInV0Button name={section.openInV0Name} className="w-fit" />
              </div>
              <div
                className={`relative flex items-center justify-center ${section.heightClass}`}
              >
                {section.content}
              </div>
            </section>
          ))}
        </main>
      </div>
    </div>
  )
}
