"use client"

import * as React from "react"
import Autoplay from "embla-carousel-autoplay"

import { HudCard, HudCardContent } from "@/registry/sauce/ui/hud-card"
import {
  HudCarousel,
  HudCarouselContent,
  HudCarouselItem,
  HudCarouselNext,
  HudCarouselPrevious,
} from "@/registry/sauce/ui/hud-carousel"

export default function CarouselPlugin() {
  const plugin = React.useRef(
    Autoplay({ delay: 2000, stopOnInteraction: true })
  )

  return (
    <HudCarousel
      plugins={[plugin.current]}
      className="w-full max-w-xs"
      onMouseEnter={plugin.current.stop}
      onMouseLeave={plugin.current.reset}
    >
      <HudCarouselContent>
        {Array.from({ length: 5 }).map((_, index) => (
          <HudCarouselItem key={index}>
            <div className="p-1">
              <HudCard>
                <HudCardContent className="flex aspect-square items-center justify-center p-6">
                  <span className="text-4xl font-semibold">{index + 1}</span>
                </HudCardContent>
              </HudCard>
            </div>
          </HudCarouselItem>
        ))}
      </HudCarouselContent>
      <HudCarouselPrevious />
      <HudCarouselNext />
    </HudCarousel>
  )
}
