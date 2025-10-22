"use client"

import * as React from "react"
import { ChevronLeft, ChevronRight, X } from "lucide-react"

import { cn } from "@/lib/utils"

import { HudButton } from "./hud-button"

export interface GalleryImage {
  src: string
  alt?: string
  caption?: string
  thumbnail?: string
}

export interface HudMediaGalleryProps {
  images: GalleryImage[]
  layout?: "grid" | "masonry"
  columns?: 2 | 3 | 4
  lightbox?: boolean
  className?: string
}

export function HudMediaGallery({
  images,
  layout = "grid",
  columns = 3,
  lightbox = true,
  className,
}: HudMediaGalleryProps) {
  const [lightboxIndex, setLightboxIndex] = React.useState<number | null>(null)

  const gridCols = {
    2: "md:grid-cols-2",
    3: "md:grid-cols-3",
    4: "md:grid-cols-4",
  }

  const handlePrevious = () => {
    if (lightboxIndex === null) return
    setLightboxIndex((lightboxIndex - 1 + images.length) % images.length)
  }

  const handleNext = () => {
    if (lightboxIndex === null) return
    setLightboxIndex((lightboxIndex + 1) % images.length)
  }

  React.useEffect(() => {
    if (lightboxIndex === null) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null)
      if (e.key === "ArrowLeft") handlePrevious()
      if (e.key === "ArrowRight") handleNext()
    }

    document.addEventListener("keydown", handleKeyDown)
    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [lightboxIndex])

  return (
    <>
      <div
        className={cn(
          "grid gap-4",
          layout === "grid" && gridCols[columns],
          className
        )}
      >
        {images.map((image, index) => (
          <button
            key={index}
            type="button"
            onClick={() => lightbox && setLightboxIndex(index)}
            className={cn(
              "group border-foreground/20 bg-background hover:border-foreground/40 relative overflow-hidden border transition-all",
              lightbox && "cursor-pointer"
            )}
          >
            <img
              src={image.thumbnail || image.src}
              alt={image.alt || `Image ${index + 1}`}
              className="h-full w-full object-cover transition-transform group-hover:scale-105"
            />
            {image.caption && (
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-3 opacity-0 transition-opacity group-hover:opacity-100">
                <p className="font-mono text-xs text-white">{image.caption}</p>
              </div>
            )}
          </button>
        ))}
      </div>

      {/* Lightbox */}
      {lightbox && lightboxIndex !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm">
          {/* Close Button */}
          <HudButton
            variant="ghost"
            size="icon"
            onClick={() => setLightboxIndex(null)}
            className="absolute top-4 right-4 text-white hover:bg-white/10"
          >
            <X className="h-5 w-5" />
          </HudButton>

          {/* Previous Button */}
          {images.length > 1 && (
            <HudButton
              variant="ghost"
              size="icon"
              onClick={handlePrevious}
              className="absolute top-1/2 left-4 -translate-y-1/2 text-white hover:bg-white/10"
            >
              <ChevronLeft className="h-6 w-6" />
            </HudButton>
          )}

          {/* Image */}
          <div className="flex max-h-[90vh] max-w-[90vw] flex-col items-center gap-4">
            <img
              src={images[lightboxIndex].src}
              alt={images[lightboxIndex].alt || `Image ${lightboxIndex + 1}`}
              className="max-h-full max-w-full object-contain"
            />
            {images[lightboxIndex].caption && (
              <p className="font-mono text-sm text-white/90">
                {images[lightboxIndex].caption}
              </p>
            )}
            <p className="font-mono text-xs text-white/60">
              {lightboxIndex + 1} / {images.length}
            </p>
          </div>

          {/* Next Button */}
          {images.length > 1 && (
            <HudButton
              variant="ghost"
              size="icon"
              onClick={handleNext}
              className="absolute top-1/2 right-4 -translate-y-1/2 text-white hover:bg-white/10"
            >
              <ChevronRight className="h-6 w-6" />
            </HudButton>
          )}
        </div>
      )}
    </>
  )
}
