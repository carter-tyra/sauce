"use client"

import * as React from "react"

import { HudCard, HudCardContent } from "@/registry/sauce/ui/hud-card"
import {
  HudCarousel,
  HudCarouselContent,
  HudCarouselItem,
  HudCarouselNext,
  HudCarouselPrevious,
  type HudCarouselApi,
} from "@/registry/sauce/ui/hud-carousel"

export default function CarouselDApiDemo() {
  const [api, setApi] = React.useState<HudCarouselApi>()
  const [current, setCurrent] = React.useState(0)
  const [count, setCount] = React.useState(0)

  React.useEffect(() => {
    if (!api) {
      return
    }

    setCount(api.scrollSnapList().length)
    setCurrent(api.selectedScrollSnap() + 1)

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap() + 1)
    })
  }, [api])

  return (
    <div className="mx-auto max-w-xs">
      <HudCarousel setApi={setApi} className="w-full max-w-xs">
        <HudCarouselContent>
          {Array.from({ length: 5 }).map((_, index) => (
            <HudCarouselItem key={index}>
              <HudCard className="rounded-none border bg-transparent font-mono text-xs tracking-[-0.03em] shadow-sm">
                <HudCardContent className="flex aspect-square items-center justify-center p-6">
                  <span className="text-foreground-secondary font-mono text-4xl font-semibold tracking-[-0.03em]">
                    {index + 1}
                  </span>
                </HudCardContent>
              </HudCard>
            </HudCarouselItem>
          ))}
        </HudCarouselContent>
        <HudCarouselPrevious className="text-foreground-secondary rounded-none font-mono text-xs" />
        <HudCarouselNext className="text-foreground-secondary rounded-none font-mono text-xs" />
      </HudCarousel>
      <div className="text-foreground-secondary py-2 text-center font-mono text-xs tracking-[-0.03em]">
        Slide{" "}
        <span className="text-primary/90 font-mono text-xs tracking-[-0.03em]">
          {current}
        </span>{" "}
        of{" "}
        <span className="text-primary/90 font-mono text-xs tracking-[-0.03em]">
          {count}
        </span>
      </div>
    </div>
  )
}
