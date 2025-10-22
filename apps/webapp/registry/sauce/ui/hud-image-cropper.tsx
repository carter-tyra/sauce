"use client"

import * as React from "react"
import { Move, RotateCw, ZoomIn, ZoomOut } from "lucide-react"

import { cn } from "@/lib/utils"

import { HudButton } from "./hud-button"

export interface HudImageCropperProps {
  src: string
  aspectRatio?: number
  cropShape?: "rect" | "round"
  showGrid?: boolean
  onCrop?: (croppedImage: string) => void
  className?: string
}

export function HudImageCropper({
  src,
  aspectRatio = 1,
  cropShape = "rect",
  showGrid = true,
  onCrop,
  className,
}: HudImageCropperProps) {
  const [zoom, setZoom] = React.useState(1)
  const [rotation, setRotation] = React.useState(0)
  const [position, setPosition] = React.useState({ x: 0, y: 0 })
  const [isDragging, setIsDragging] = React.useState(false)
  const [dragStart, setDragStart] = React.useState({ x: 0, y: 0 })
  const containerRef = React.useRef<HTMLDivElement>(null)
  const imageRef = React.useRef<HTMLImageElement>(null)

  const handleZoomIn = () => setZoom((prev) => Math.min(prev + 0.1, 3))
  const handleZoomOut = () => setZoom((prev) => Math.max(prev - 0.1, 0.5))
  const handleRotate = () => setRotation((prev) => (prev + 90) % 360)

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true)
    setDragStart({
      x: e.clientX - position.x,
      y: e.clientY - position.y,
    })
  }

  React.useEffect(() => {
    if (!isDragging) return

    const handleMouseMove = (e: MouseEvent) => {
      setPosition({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y,
      })
    }

    const handleMouseUp = () => {
      setIsDragging(false)
    }

    document.addEventListener("mousemove", handleMouseMove)
    document.addEventListener("mouseup", handleMouseUp)

    return () => {
      document.removeEventListener("mousemove", handleMouseMove)
      document.removeEventListener("mouseup", handleMouseUp)
    }
  }, [isDragging, dragStart])

  const handleCrop = () => {
    if (!containerRef.current || !imageRef.current) return

    const canvas = document.createElement("canvas")
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const container = containerRef.current.getBoundingClientRect()
    const size = Math.min(container.width, container.height) * 0.8

    canvas.width = size
    canvas.height = size / aspectRatio

    ctx.save()
    ctx.translate(canvas.width / 2, canvas.height / 2)
    ctx.rotate((rotation * Math.PI) / 180)
    ctx.scale(zoom, zoom)
    ctx.translate(-canvas.width / 2, -canvas.height / 2)

    const img = imageRef.current
    ctx.drawImage(
      img,
      position.x + (canvas.width - img.width) / 2,
      position.y + (canvas.height - img.height) / 2
    )

    ctx.restore()

    const croppedImage = canvas.toDataURL("image/png")
    onCrop?.(croppedImage)
  }

  return (
    <div className={cn("flex flex-col gap-4", className)}>
      {/* Controls */}
      <div className="flex items-center justify-center gap-2">
        <HudButton variant="outline" size="icon" onClick={handleZoomOut}>
          <ZoomOut className="h-4 w-4" />
        </HudButton>
        <span className="text-foreground/60 min-w-12 text-center font-mono text-xs">
          {Math.round(zoom * 100)}%
        </span>
        <HudButton variant="outline" size="icon" onClick={handleZoomIn}>
          <ZoomIn className="h-4 w-4" />
        </HudButton>
        <HudButton variant="outline" size="icon" onClick={handleRotate}>
          <RotateCw className="h-4 w-4" />
        </HudButton>
        <HudButton variant="default" size="sm" onClick={handleCrop}>
          Crop Image
        </HudButton>
      </div>

      {/* Crop Area */}
      <div
        ref={containerRef}
        className="border-foreground/20 relative aspect-square w-full overflow-hidden border bg-black/50"
      >
        {/* Image */}
        <div
          className={cn(
            "absolute inset-0 flex items-center justify-center",
            isDragging ? "cursor-grabbing" : "cursor-grab"
          )}
          onMouseDown={handleMouseDown}
        >
          <img
            ref={imageRef}
            src={src}
            alt="Crop"
            className="max-h-full max-w-full select-none"
            style={{
              transform: `translate(${position.x}px, ${position.y}px) scale(${zoom}) rotate(${rotation}deg)`,
            }}
            draggable={false}
          />
        </div>

        {/* Crop Overlay */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div
            className={cn(
              "border-foreground border-2",
              cropShape === "round" && "rounded-full"
            )}
            style={{
              width: "80%",
              height: `${80 / aspectRatio}%`,
            }}
          >
            {showGrid && cropShape === "rect" && (
              <div className="h-full w-full">
                <div className="bg-foreground/30 absolute top-0 left-1/3 h-full w-px" />
                <div className="bg-foreground/30 absolute top-0 left-2/3 h-full w-px" />
                <div className="bg-foreground/30 absolute top-1/3 left-0 h-px w-full" />
                <div className="bg-foreground/30 absolute top-2/3 left-0 h-px w-full" />
              </div>
            )}
          </div>
        </div>

        {/* Hint */}
        {!isDragging && (
          <div className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2">
            <div className="border-foreground/20 bg-background/90 flex items-center gap-2 rounded border px-3 py-1 backdrop-blur-sm">
              <Move className="text-foreground/60 h-3 w-3" />
              <span className="text-foreground/60 font-mono text-xs">
                Drag to reposition
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
