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
              <HudCard>
                <HudCardContent className="flex aspect-square items-center justify-center p-6">
                  <span className="text-4xl font-semibold">{index + 1}</span>
                </HudCardContent>
              </HudCard>
            </HudCarouselItem>
          ))}
        </HudCarouselContent>
        <HudCarouselPrevious />
        <HudCarouselNext />
      </HudCarousel>
      <div className="text-muted-foreground py-2 text-center text-sm">
        Slide {current} of {count}
      </div>
    </div>
  )
}
