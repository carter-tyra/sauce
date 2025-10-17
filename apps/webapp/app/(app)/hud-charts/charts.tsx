import * as React from "react"

import { HudChartAreaAxes } from "@/registry/sauce/charts/chart-area-axes"
import { HudChartAreaDefault } from "@/registry/sauce/charts/chart-area-default"
import { HudChartAreaGradient } from "@/registry/sauce/charts/chart-area-gradient"
import { HudChartAreaIcons } from "@/registry/sauce/charts/chart-area-icons"
import { HudChartAreaInteractive } from "@/registry/sauce/charts/chart-area-interactive"
import { HudChartAreaLegend } from "@/registry/sauce/charts/chart-area-legend"
import { HudChartAreaLinear } from "@/registry/sauce/charts/chart-area-linear"
import { HudChartAreaStacked } from "@/registry/sauce/charts/chart-area-stacked"
import { HudChartAreaStackedExpand } from "@/registry/sauce/charts/chart-area-stacked-expand"
import { HudChartAreaStep } from "@/registry/sauce/charts/chart-area-step"
import { HudChartBarActive } from "@/registry/sauce/charts/chart-bar-active"
import { HudChartBarDefault } from "@/registry/sauce/charts/chart-bar-default"
import { HudChartBarHorizontal } from "@/registry/sauce/charts/chart-bar-horizontal"
import { HudChartBarInteractive } from "@/registry/sauce/charts/chart-bar-interactive"
import { HudChartBarLabel } from "@/registry/sauce/charts/chart-bar-label"
import { HudChartBarLabelCustom } from "@/registry/sauce/charts/chart-bar-label-custom"
import { HudChartBarMixed } from "@/registry/sauce/charts/chart-bar-mixed"
import { HudChartBarMultiple } from "@/registry/sauce/charts/chart-bar-multiple"
import { HudChartBarNegative } from "@/registry/sauce/charts/chart-bar-negative"
import { HudChartBarStacked } from "@/registry/sauce/charts/chart-bar-stacked"
import { HudChartLineDefault } from "@/registry/sauce/charts/chart-line-default"
import { HudChartLineDots } from "@/registry/sauce/charts/chart-line-dots"
import { HudChartLineDotsColors } from "@/registry/sauce/charts/chart-line-dots-colors"
import { HudChartLineDotsCustom } from "@/registry/sauce/charts/chart-line-dots-custom"
import { HudChartLineInteractive } from "@/registry/sauce/charts/chart-line-interactive"
import { HudChartLineLabel } from "@/registry/sauce/charts/chart-line-label"
import { HudChartLineLabelCustom } from "@/registry/sauce/charts/chart-line-label-custom"
import { HudChartLineLinear } from "@/registry/sauce/charts/chart-line-linear"
import { HudChartLineMultiple } from "@/registry/sauce/charts/chart-line-multiple"
import { HudChartLineStep } from "@/registry/sauce/charts/chart-line-step"
import { HudChartPieDonut } from "@/registry/sauce/charts/chart-pie-donut"
import { HudChartPieDonutActive } from "@/registry/sauce/charts/chart-pie-donut-active"
import { HudChartPieDonutText } from "@/registry/sauce/charts/chart-pie-donut-text"
import { HudChartPieInteractive } from "@/registry/sauce/charts/chart-pie-interactive"
import { HudChartPieLabel } from "@/registry/sauce/charts/chart-pie-label"
import { HudChartPieLabelCustom } from "@/registry/sauce/charts/chart-pie-label-custom"
import { HudChartPieLabelList } from "@/registry/sauce/charts/chart-pie-label-list"
import { HudChartPieLegend } from "@/registry/sauce/charts/chart-pie-legend"
import { HudChartPieSeparatorNone } from "@/registry/sauce/charts/chart-pie-separator-none"
import { HudChartPieSimple } from "@/registry/sauce/charts/chart-pie-simple"
import { HudChartPieStacked } from "@/registry/sauce/charts/chart-pie-stacked"
import { HudChartRadarDefault } from "@/registry/sauce/charts/chart-radar-default"
import { HudChartRadarDots } from "@/registry/sauce/charts/chart-radar-dots"
import { HudChartRadarGridCircle } from "@/registry/sauce/charts/chart-radar-grid-circle"
import { HudChartRadarGridCircleFill } from "@/registry/sauce/charts/chart-radar-grid-circle-fill"
import { HudChartRadarGridCircleNoLines } from "@/registry/sauce/charts/chart-radar-grid-circle-no-lines"
import { HudChartRadarGridCustom } from "@/registry/sauce/charts/chart-radar-grid-custom"
import { HudChartRadarGridFill } from "@/registry/sauce/charts/chart-radar-grid-fill"
import { HudChartRadarGridNone } from "@/registry/sauce/charts/chart-radar-grid-none"
import { HudChartRadarIcons } from "@/registry/sauce/charts/chart-radar-icons"
import { HudChartRadarLabelCustom } from "@/registry/sauce/charts/chart-radar-label-custom"
import { HudChartRadarLegend } from "@/registry/sauce/charts/chart-radar-legend"
import { HudChartRadarLinesOnly } from "@/registry/sauce/charts/chart-radar-lines-only"
import { HudChartRadarMultiple } from "@/registry/sauce/charts/chart-radar-multiple"
import { HudChartRadarRadius } from "@/registry/sauce/charts/chart-radar-radius"
import { HudChartRadialGrid } from "@/registry/sauce/charts/chart-radial-grid"
import { HudChartRadialLabel } from "@/registry/sauce/charts/chart-radial-label"
import { HudChartRadialShape } from "@/registry/sauce/charts/chart-radial-shape"
import { HudChartRadialSimple } from "@/registry/sauce/charts/chart-radial-simple"
import { HudChartRadialStacked } from "@/registry/sauce/charts/chart-radial-stacked"
import { HudChartRadialText } from "@/registry/sauce/charts/chart-radial-text"
import { HudChartTooltipAdvanced } from "@/registry/sauce/charts/chart-tooltip-advanced"
import { HudChartTooltipDefault } from "@/registry/sauce/charts/chart-tooltip-default"
import { HudChartTooltipFormatter } from "@/registry/sauce/charts/chart-tooltip-formatter"
import { HudChartTooltipIcons } from "@/registry/sauce/charts/chart-tooltip-icons"
import { HudChartTooltipIndicatorLine } from "@/registry/sauce/charts/chart-tooltip-indicator-line"
import { HudChartTooltipIndicatorNone } from "@/registry/sauce/charts/chart-tooltip-indicator-none"
import { HudChartTooltipLabelCustom } from "@/registry/sauce/charts/chart-tooltip-label-custom"
import { HudChartTooltipLabelFormatter } from "@/registry/sauce/charts/chart-tooltip-label-formatter"
import { HudChartTooltipLabelNone } from "@/registry/sauce/charts/chart-tooltip-label-none"

type ChartComponent = React.ComponentType

interface ChartItem {
  id: string
  component: ChartComponent
  fullWidth?: boolean
}

interface ChartGroups {
  area: ChartItem[]
  bar: ChartItem[]
  line: ChartItem[]
  pie: ChartItem[]
  radar: ChartItem[]
  radial: ChartItem[]
  tooltip: ChartItem[]
}

export const charts: ChartGroups = {
  area: [
    {
      id: "chart-area-interactive",
      component: HudChartAreaInteractive,
      fullWidth: true,
    },
    { id: "chart-area-default", component: HudChartAreaDefault },
    { id: "chart-area-linear", component: HudChartAreaLinear },
    { id: "chart-area-step", component: HudChartAreaStep },
    { id: "chart-area-legend", component: HudChartAreaLegend },
    { id: "chart-area-stacked", component: HudChartAreaStacked },
    { id: "chart-area-stacked-expand", component: HudChartAreaStackedExpand },
    { id: "chart-area-icons", component: HudChartAreaIcons },
    { id: "chart-area-gradient", component: HudChartAreaGradient },
    { id: "chart-area-axes", component: HudChartAreaAxes },
  ],
  bar: [
    {
      id: "chart-bar-interactive",
      component: HudChartBarInteractive,
      fullWidth: true,
    },
    { id: "chart-bar-default", component: HudChartBarDefault },
    { id: "chart-bar-horizontal", component: HudChartBarHorizontal },
    { id: "chart-bar-multiple", component: HudChartBarMultiple },
    { id: "chart-bar-stacked", component: HudChartBarStacked },
    { id: "chart-bar-label", component: HudChartBarLabel },
    { id: "chart-bar-label-custom", component: HudChartBarLabelCustom },
    { id: "chart-bar-mixed", component: HudChartBarMixed },
    { id: "chart-bar-active", component: HudChartBarActive },
    { id: "chart-bar-negative", component: HudChartBarNegative },
  ],
  line: [
    {
      id: "chart-line-interactive",
      component: HudChartLineInteractive,
      fullWidth: true,
    },
    { id: "chart-line-default", component: HudChartLineDefault },
    { id: "chart-line-linear", component: HudChartLineLinear },
    { id: "chart-line-step", component: HudChartLineStep },
    { id: "chart-line-multiple", component: HudChartLineMultiple },
    { id: "chart-line-dots", component: HudChartLineDots },
    { id: "chart-line-dots-custom", component: HudChartLineDotsCustom },
    { id: "chart-line-dots-colors", component: HudChartLineDotsColors },
    { id: "chart-line-label", component: HudChartLineLabel },
    { id: "chart-line-label-custom", component: HudChartLineLabelCustom },
  ],
  pie: [
    { id: "chart-pie-simple", component: HudChartPieSimple },
    { id: "chart-pie-separator-none", component: HudChartPieSeparatorNone },
    { id: "chart-pie-label", component: HudChartPieLabel },
    { id: "chart-pie-label-custom", component: HudChartPieLabelCustom },
    { id: "chart-pie-label-list", component: HudChartPieLabelList },
    { id: "chart-pie-legend", component: HudChartPieLegend },
    { id: "chart-pie-donut", component: HudChartPieDonut },
    { id: "chart-pie-donut-active", component: HudChartPieDonutActive },
    { id: "chart-pie-donut-text", component: HudChartPieDonutText },
    { id: "chart-pie-stacked", component: HudChartPieStacked },
    { id: "chart-pie-interactive", component: HudChartPieInteractive },
  ],
  radar: [
    { id: "chart-radar-default", component: HudChartRadarDefault },
    { id: "chart-radar-dots", component: HudChartRadarDots },
    { id: "chart-radar-lines-only", component: HudChartRadarLinesOnly },
    { id: "chart-radar-label-custom", component: HudChartRadarLabelCustom },
    { id: "chart-radar-grid-custom", component: HudChartRadarGridCustom },
    { id: "chart-radar-grid-none", component: HudChartRadarGridNone },
    { id: "chart-radar-grid-circle", component: HudChartRadarGridCircle },
    {
      id: "chart-radar-grid-circle-no-lines",
      component: HudChartRadarGridCircleNoLines,
    },
    { id: "chart-radar-grid-circle-fill", component: HudChartRadarGridCircleFill },
    { id: "chart-radar-grid-fill", component: HudChartRadarGridFill },
    { id: "chart-radar-multiple", component: HudChartRadarMultiple },
    { id: "chart-radar-legend", component: HudChartRadarLegend },
    { id: "chart-radar-icons", component: HudChartRadarIcons },
    { id: "chart-radar-radius", component: HudChartRadarRadius },
  ],
  radial: [
    { id: "chart-radial-simple", component: HudChartRadialSimple },
    { id: "chart-radial-label", component: HudChartRadialLabel },
    { id: "chart-radial-grid", component: HudChartRadialGrid },
    { id: "chart-radial-text", component: HudChartRadialText },
    { id: "chart-radial-shape", component: HudChartRadialShape },
    { id: "chart-radial-stacked", component: HudChartRadialStacked },
  ],
  tooltip: [
    { id: "chart-tooltip-default", component: HudChartTooltipDefault },
    {
      id: "chart-tooltip-indicator-line",
      component: HudChartTooltipIndicatorLine,
    },
    {
      id: "chart-tooltip-indicator-none",
      component: HudChartTooltipIndicatorNone,
    },
    { id: "chart-tooltip-label-custom", component: HudChartTooltipLabelCustom },
    {
      id: "chart-tooltip-label-formatter",
      component: HudChartTooltipLabelFormatter,
    },
    { id: "chart-tooltip-label-none", component: HudChartTooltipLabelNone },
    { id: "chart-tooltip-formatter", component: HudChartTooltipFormatter },
    { id: "chart-tooltip-icons", component: HudChartTooltipIcons },
    { id: "chart-tooltip-advanced", component: HudChartTooltipAdvanced },
  ],
}

// Export individual components for backward compatibility
export {
  HudChartAreaDefault,
  HudChartAreaLinear,
  HudChartAreaStep,
  HudChartAreaLegend,
  HudChartAreaStacked,
  HudChartAreaStackedExpand,
  HudChartAreaIcons,
  HudChartAreaGradient,
  HudChartAreaAxes,
  HudChartAreaInteractive,
  HudChartBarDefault,
  HudChartBarHorizontal,
  HudChartBarMultiple,
  HudChartBarStacked,
  HudChartBarLabel,
  HudChartBarLabelCustom,
  HudChartBarMixed,
  HudChartBarActive,
  HudChartBarNegative,
  HudChartBarInteractive,
  HudChartLineDefault,
  HudChartLineLinear,
  HudChartLineStep,
  HudChartLineMultiple,
  HudChartLineDots,
  HudChartLineDotsCustom,
  HudChartLineDotsColors,
  HudChartLineLabel,
  HudChartLineLabelCustom,
  HudChartLineInteractive,
  HudChartPieSimple,
  HudChartPieSeparatorNone,
  HudChartPieLabel,
  HudChartPieLabelCustom,
  HudChartPieLabelList,
  HudChartPieLegend,
  HudChartPieDonut,
  HudChartPieDonutActive,
  HudChartPieDonutText,
  HudChartPieStacked,
  HudChartPieInteractive,
  HudChartRadarDefault,
  HudChartRadarDots,
  HudChartRadarLinesOnly,
  HudChartRadarLabelCustom,
  HudChartRadarGridCustom,
  HudChartRadarGridNone,
  HudChartRadarGridCircle,
  HudChartRadarGridCircleNoLines,
  HudChartRadarGridCircleFill,
  HudChartRadarGridFill,
  HudChartRadarMultiple,
  HudChartRadarLegend,
  HudChartRadarIcons,
  HudChartRadarRadius,
  HudChartRadialSimple,
  HudChartRadialLabel,
  HudChartRadialGrid,
  HudChartRadialText,
  HudChartRadialShape,
  HudChartRadialStacked,
  HudChartTooltipDefault,
  HudChartTooltipIndicatorLine,
  HudChartTooltipIndicatorNone,
  HudChartTooltipLabelCustom,
  HudChartTooltipLabelFormatter,
  HudChartTooltipLabelNone,
  HudChartTooltipFormatter,
  HudChartTooltipIcons,
  HudChartTooltipAdvanced,
}
