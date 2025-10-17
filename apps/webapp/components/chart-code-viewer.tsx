import * as React from "react"

import { cn } from "@/lib/utils"
import { useMediaQuery } from "@/hooks/use-media-query"
import { ChartCopyButton } from "@/components/chart-copy-button"
import { Chart } from "@/components/chart-display"
import { getIconForLanguageExtension } from "@/components/icons"
import { OpenInV0Button } from "@/components/open-in-v0"
import { HudButton } from "@/registry/sauce/ui/hud-button"
import {
  HudDrawer,
  HudDrawerContent,
  HudDrawerDescription,
  HudDrawerHeader,
  HudDrawerTitle,
  HudDrawerTrigger,
} from "@/registry/sauce/ui/hud-drawer"
import {
  HudSheet,
  HudSheetContent,
  HudSheetDescription,
  HudSheetHeader,
  HudSheetTitle,
  HudSheetTrigger,
} from "@/registry/sauce/ui/hud-sheet"

export function ChartCodeViewer({
  chart,
  className,
  children,
}: {
  chart: Chart
} & React.ComponentProps<"div">) {
  const isDesktop = useMediaQuery("(min-width: 768px)")

  const button = (
    <HudButton
      size="sm"
      variant="outline"
      className="text-foreground hover:bg-muted dark:text-foreground h-6  border bg-transparent px-2 text-xs shadow-none"
    >
      View Code
    </HudButton>
  )

  const content = (
    <div className="flex min-h-0 flex-1 flex-col gap-0">
      <div className="chart-wrapper theme-container hidden sm:block [&_[data-chart]]:mx-auto [&_[data-chart]]:max-h-[35vh] [&>div]:rounded-none [&>div]:border-0 [&>div]:border-b [&>div]:shadow-none">
        {children}
      </div>
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden p-4">
        <figure
          data-rehype-pretty-code-figure=""
          className="mt-0 flex h-auto min-w-0 flex-1 flex-col overflow-hidden"
        >
          <figcaption
            className="text-foreground [&>svg]:text-foreground flex h-12 shrink-0 items-center gap-2 border-b py-2 pr-2 pl-4 [&>svg]:size-4 [&>svg]:opacity-70"
            data-language="tsx"
          >
            {getIconForLanguageExtension("tsx")}
            {chart.name}
            <div className="ml-auto flex items-center gap-2">
              <ChartCopyButton
                event="copy_chart_code"
                name={chart.name}
                code={chart.files?.[0]?.content ?? ""}
              />
              <OpenInV0Button name={chart.name} className="" />
            </div>
          </figcaption>
          <div
            dangerouslySetInnerHTML={{
              __html: chart.highlightedCode,
            }}
            className="no-scrollbar overflow-y-auto"
          />
        </figure>
      </div>
    </div>
  )

  if (!isDesktop) {
    return (
      <HudDrawer>
        <HudDrawerTrigger asChild>{button}</HudDrawerTrigger>
        <HudDrawerContent
          className={cn(
            "flex max-h-[80vh] flex-col sm:max-h-[90vh] [&>div.bg-muted]:shrink-0",
            className
          )}
        >
          <HudDrawerHeader className="sr-only">
            <HudDrawerTitle>Code</HudDrawerTitle>
            <HudDrawerDescription>View the code for the chart.</HudDrawerDescription>
          </HudDrawerHeader>
          <div className="flex h-full flex-col overflow-auto">{content}</div>
        </HudDrawerContent>
      </HudDrawer>
    )
  }

  return (
    <HudSheet>
      <HudSheetTrigger asChild>{button}</HudSheetTrigger>
      <HudSheetContent
        side="right"
        className={cn(
          "flex flex-col gap-0 border-l-0 p-0 sm:max-w-sm md:w-[700px] md:max-w-[700px] dark:border-l",
          className
        )}
      >
        <HudSheetHeader className="sr-only">
          <HudSheetTitle>Code</HudSheetTitle>
          <HudSheetDescription>View the code for the chart.</HudSheetDescription>
        </HudSheetHeader>
        {content}
      </HudSheetContent>
    </HudSheet>
  )
}