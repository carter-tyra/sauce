export interface HudChartDataPoint {
  [key: string]: string | number | undefined
}

export interface HudChartSeries {
  dataKey: string
  name?: string
  color?: string
  strokeWidth?: number
  strokeDasharray?: string
  fill?: string
  opacity?: number
}

export interface HudChartConfig {
  data: HudChartDataPoint[]
  series: HudChartSeries[]
  xAxisKey?: string
  yAxisDomain?: [number, number] | ["auto", "auto"]
  showGrid?: boolean
  showAxes?: boolean
  showTooltip?: boolean
  showLegend?: boolean
  animate?: boolean
}

/**
 * Normalize data for consistent chart rendering
 */
export function normalizeChartData(data: HudChartDataPoint[]): HudChartDataPoint[] {
  return data.map((point) => {
    const normalized: HudChartDataPoint = {}
    Object.keys(point).forEach((key) => {
      const value = point[key]
      normalized[key] = typeof value === "number" ? value : value
    })
    return normalized
  })
}

/**
 * Calculate domain for Y-axis based on data
 */
export function calculateYDomain(data: HudChartDataPoint[], dataKeys: string[], padding = 0.1): [number, number] {
  let min = Number.POSITIVE_INFINITY
  let max = Number.NEGATIVE_INFINITY

  data.forEach((point) => {
    dataKeys.forEach((key) => {
      const value = point[key]
      if (typeof value === "number") {
        min = Math.min(min, value)
        max = Math.max(max, value)
      }
    })
  })

  const range = max - min
  const paddingValue = range * padding

  return [Math.floor(min - paddingValue), Math.ceil(max + paddingValue)]
}

/**
 * Generate time series data for demos
 */
export function generateTimeSeriesData(
  points: number,
  series: number,
  options?: {
    startDate?: Date
    interval?: "hour" | "day" | "week" | "month"
    min?: number
    max?: number
    trend?: "up" | "down" | "flat"
  },
): HudChartDataPoint[] {
  const { startDate = new Date(), interval = "day", min = 0, max = 100, trend = "flat" } = options || {}

  const data: HudChartDataPoint[] = []
  const intervalMs = {
    hour: 3600000,
    day: 86400000,
    week: 604800000,
    month: 2592000000,
  }[interval]

  for (let i = 0; i < points; i++) {
    const timestamp = new Date(startDate.getTime() + i * intervalMs)
    const point: HudChartDataPoint = {
      timestamp: timestamp.toISOString(),
      date: timestamp.toLocaleDateString(),
    }

    for (let s = 0; s < series; s++) {
      const trendValue =
        trend === "up" ? (i / points) * (max - min) : trend === "down" ? ((points - i) / points) * (max - min) : 0
      const randomValue = Math.random() * (max - min) * 0.3
      const baseValue = (max + min) / 2
      point[`series${s + 1}`] = Math.max(min, Math.min(max, baseValue + trendValue + randomValue))
    }

    data.push(point)
  }

  return data
}

/**
 * Generate categorical data for demos
 */
export function generateCategoricalData(
  categories: string[],
  series: number,
  options?: {
    min?: number
    max?: number
  },
): HudChartDataPoint[] {
  const { min = 0, max = 100 } = options || {}

  return categories.map((category) => {
    const point: HudChartDataPoint = { category }

    for (let s = 0; s < series; s++) {
      point[`series${s + 1}`] = min + Math.random() * (max - min)
    }

    return point
  })
}

/**
 * HUD color palette for charts
 */
export const HUD_COLORS = {
  primary: "hsl(var(--foreground))",
  secondary: "hsl(var(--muted-foreground))",
  accent: "hsl(var(--accent-foreground))",
  success: "hsl(142, 76%, 36%)",
  warning: "hsl(48, 96%, 53%)",
  danger: "hsl(0, 84%, 60%)",
  grid: "hsl(var(--border))",
} as const

/**
 * Get color from HUD palette by index
 */
export function getHudColor(index: number): string {
  const colors = Object.values(HUD_COLORS)
  return colors[index % colors.length]
}
