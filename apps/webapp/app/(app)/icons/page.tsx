"use client"

import { useState } from "react"
import {
  HudGeometricIcon,
  HudIconGrid,
  type IconVariant,
  type IconCategory,
  getIconCategory,
} from "@/registry/sauce/ui/hud-geometric-icon"
import { HudContainer } from "@/registry/sauce/ui/hud-container"
import { HudButton } from "@/registry/sauce/ui/hud-button"
import {
  HudSelect,
  HudSelectTrigger,
  HudSelectValue,
  HudSelectContent,
  HudSelectItem,
} from "@/registry/sauce/ui/hud-select"
import { HudInput } from "@/registry/sauce/ui/hud-input"
import { HudLabel } from "@/registry/sauce/ui/hud-label"
import { HudSwitch } from "@/registry/sauce/ui/hud-switch"
import Image from "next/image"

// All available icons organized by category
const allIcons: Array<{ variant: IconVariant; id: string }> = [
  // 3D Forms
  { variant: "cube-isometric", id: "001" },
  { variant: "cylinder-3d", id: "002" },
  { variant: "cone-3d", id: "003" },
  { variant: "pyramid-3d", id: "004" },
  { variant: "sphere-gradient", id: "005" },
  { variant: "torus-3d", id: "006" },
  { variant: "ribbon-fold", id: "007" },
  { variant: "stacked-layers", id: "008" },
  { variant: "database-stack", id: "009" },
  // Wireframe
  { variant: "wireframe-cube", id: "010" },
  { variant: "wireframe-hexagon", id: "011" },
  { variant: "wireframe-sphere", id: "012" },
  { variant: "wireframe-pyramid", id: "013" },
  { variant: "wireframe-octagon", id: "014" },
  { variant: "wireframe-diamond", id: "015" },
  { variant: "wireframe-star", id: "016" },
  { variant: "node-network", id: "017" },
  // Radial
  { variant: "concentric-circles", id: "018" },
  { variant: "radial-burst", id: "019" },
  { variant: "spiral-galaxy", id: "020" },
  { variant: "target-rings", id: "021" },
  { variant: "orbital-rings", id: "022" },
  { variant: "compass-rose", id: "023" },
  { variant: "flower-petals", id: "024" },
  { variant: "sun-rays", id: "025" },
  // Sacred Geometry
  { variant: "triangle-nested", id: "026" },
  { variant: "hexagon-nested", id: "027" },
  { variant: "star-of-david", id: "028" },
  { variant: "flower-of-life", id: "029" },
  { variant: "vesica-piscis", id: "030" },
  { variant: "metatron-cube", id: "031" },
  { variant: "pentagon-nested", id: "032" },
  { variant: "sacred-triangle", id: "033" },
  // Patterns
  { variant: "checkered-grid", id: "034" },
  { variant: "checkered-wave", id: "035" },
  { variant: "wave-sine", id: "036" },
  { variant: "grid-mesh", id: "037" },
  { variant: "diagonal-lines", id: "038" },
  { variant: "dots-grid", id: "039" },
  { variant: "chevron-pattern", id: "040" },
  { variant: "zigzag-pattern", id: "041" },
  // Abstract
  { variant: "atomic-structure", id: "042" },
  { variant: "infinity-loop", id: "043" },
  { variant: "venn-circles", id: "044" },
  { variant: "mobius-strip", id: "045" },
  { variant: "knot-celtic", id: "046" },
  { variant: "orbital-electrons", id: "047" },
  { variant: "molecular-bond", id: "048" },
  { variant: "quantum-field", id: "049" },
  // Gradient Forms
  { variant: "gradient-sphere", id: "050" },
  { variant: "gradient-cone", id: "051" },
  { variant: "gradient-cylinder", id: "052" },
  { variant: "gradient-torus", id: "053" },
  { variant: "metallic-sphere", id: "054" },
  { variant: "glass-sphere", id: "055" },
]

export default function GeometricIconsPage() {
  const [selectedCategory, setSelectedCategory] = useState<IconCategory | "all">("all")
  const [selectedIcon, setSelectedIcon] = useState<string | undefined>()
  const [searchQuery, setSearchQuery] = useState("")
  const [size, setSize] = useState<"xs" | "sm" | "md" | "lg" | "xl" | "2xl">("md")
  const [color, setColor] = useState<"white" | "cyan" | "green" | "red" | "yellow" | "purple">("white")
  const [glow, setGlow] = useState<"none" | "subtle" | "medium" | "strong">("none")
  const [animated, setAnimated] = useState(false)
  const [showLabels, setShowLabels] = useState(false)

  // Filter icons by category and search
  const filteredIcons = allIcons.filter((icon) => {
    const matchesCategory = selectedCategory === "all" || getIconCategory(icon.variant) === selectedCategory
    const matchesSearch =
      icon.variant.toLowerCase().includes(searchQuery.toLowerCase()) || icon.id.includes(searchQuery)
    return matchesCategory && matchesSearch
  })

  return (
    <div className="min-h-screen p-8">
      <div className="mx-auto max-w-7xl space-y-8">
        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-4xl font-mono uppercase tracking-tight text-white">Geometric Icons</h1>
          <p className="font-mono text-xs text-white/60 tracking-[-0.03em] uppercase">
            {filteredIcons.length} retro-futuristic HUD icons for your interface
          </p>
        </div>

        <span className="relative inline-block w-screen h-full z-10">
            <Image src="/svg-patterns/border-line-edge-r.svg" alt="Border Line Edge" width={1000} height={1000} className="absolute top-0 left-0 w-full h-full" />
        </span>

        {/* Controls */}
        <div className="z-20">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {/* Search */}
            <div className="space-y-2">
              <HudLabel htmlFor="search" className="text-xs font-mono tracking-[-0.03em] uppercase opacity-60">Search</HudLabel>
              <HudInput
                id="search"
                placeholder="Search icons..."
                value={searchQuery}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchQuery(e.target.value)}
                className="text-xs font-mono tracking-[-0.03em]"
              />
            </div>

            {/* Category Filter */}
            <div className="space-y-2">
              <HudLabel htmlFor="category" className="text-xs font-mono tracking-[-0.03em] uppercase opacity-60 text-foreground-secondary">Category</HudLabel>
              <HudSelect
                value={selectedCategory}
                onValueChange={(value: string) => setSelectedCategory(value as IconCategory | "all")}
              >
                <HudSelectTrigger id="category" className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs uppercase border border-border">
                  <HudSelectValue placeholder="Select category" className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs uppercase" />
                </HudSelectTrigger>
                <HudSelectContent>
                  <HudSelectItem value="all" className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs uppercase">All Categories</HudSelectItem>
                  <HudSelectItem value="3d" className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs uppercase">3D Forms</HudSelectItem>
                  <HudSelectItem value="wireframe" className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs uppercase">Wireframe</HudSelectItem>
                  <HudSelectItem value="radial" className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs uppercase">Radial</HudSelectItem>
                  <HudSelectItem value="sacred" className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs uppercase">Sacred Geometry</HudSelectItem>
                  <HudSelectItem value="pattern" className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs uppercase">Patterns</HudSelectItem>
                  <HudSelectItem value="abstract" className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs uppercase">Abstract</HudSelectItem>
                  <HudSelectItem value="gradient" className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs uppercase">Gradient</HudSelectItem>
                </HudSelectContent>
              </HudSelect>
            </div>

            {/* Size */}
            <div className="space-y-2">
              <HudLabel htmlFor="size" className="text-xs font-mono tracking-[-0.03em] uppercase opacity-60 text-foreground-secondary">Size</HudLabel>
              <HudSelect value={size} onValueChange={(value: string) => setSize(value as typeof size)}>
                <HudSelectTrigger id="size" className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs uppercase border border-border">
                  <HudSelectValue placeholder="Select size" className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs uppercase" />
                </HudSelectTrigger>
                <HudSelectContent>
                  <HudSelectItem value="xs" className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs uppercase">Extra Small</HudSelectItem>
                  <HudSelectItem value="sm" className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs uppercase">Small</HudSelectItem>
                  <HudSelectItem value="md" className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs uppercase">Medium</HudSelectItem>
                  <HudSelectItem value="lg" className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs uppercase">Large</HudSelectItem>
                  <HudSelectItem value="xl" className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs uppercase">Extra Large</HudSelectItem>
                  <HudSelectItem value="2xl" className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs uppercase">2X Large</HudSelectItem>
                </HudSelectContent>
              </HudSelect>
            </div>

            {/* Color */}
            <div className="space-y-2">
              <HudLabel htmlFor="color" className="text-xs font-mono tracking-[-0.03em] uppercase opacity-60 text-foreground-secondary">Color</HudLabel>
              <HudSelect value={color} onValueChange={(value: string) => setColor(value as typeof color)}>
                <HudSelectTrigger id="color" className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs uppercase border border-border">
                  <HudSelectValue placeholder="Select color" className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs uppercase" />
                </HudSelectTrigger>
                <HudSelectContent className="bg-background border border-border">
                  <HudSelectItem value="white" className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs uppercase">White</HudSelectItem>
                  <HudSelectItem value="cyan" className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs uppercase">Cyan</HudSelectItem>
                  <HudSelectItem value="green" className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs uppercase">Green</HudSelectItem>
                  <HudSelectItem value="red" className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs uppercase">Red</HudSelectItem>
                  <HudSelectItem value="yellow" className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs uppercase">Yellow</HudSelectItem>
                  <HudSelectItem value="purple" className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs uppercase">Purple</HudSelectItem>
                </HudSelectContent>
              </HudSelect>
            </div>

          

            {/* Glow */}
            <div className="space-y-2">
              <HudLabel htmlFor="glow" className="text-xs font-mono tracking-[-0.03em] uppercase opacity-60 text-foreground-secondary">Glow Effect</HudLabel>
              <HudSelect value={glow} onValueChange={(value: string) => setGlow(value as typeof glow)}>
                <HudSelectTrigger id="glow" className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs uppercase border border-border">
                  <HudSelectValue placeholder="Select glow" className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs uppercase" />
                </HudSelectTrigger>
                <HudSelectContent className="bg-background border border-border text-foreground-secondary font-mono tracking-[-0.03em] text-xs uppercase">
                  <HudSelectItem value="none" className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs uppercase">None</HudSelectItem>
                  <HudSelectItem value="subtle" className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs uppercase">Subtle</HudSelectItem>
                  <HudSelectItem value="medium" className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs uppercase">Medium</HudSelectItem>
                  <HudSelectItem value="strong" className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs uppercase">Strong</HudSelectItem>
                </HudSelectContent>
              </HudSelect>
            </div>

            {/* Animated */}
            <div className="flex items-center space-x-2">
              <HudSwitch id="animated" checked={animated} onCheckedChange={setAnimated} className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs uppercase" />
              <HudLabel htmlFor="animated" className="text-xs font-mono tracking-[-0.03em] uppercase opacity-60 text-foreground-secondary">Animated</HudLabel>
            </div>

            {/* Show Labels */}
            <div className="flex items-center space-x-2">
              <HudSwitch id="labels" checked={showLabels} onCheckedChange={setShowLabels} className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs uppercase" />
                <HudLabel htmlFor="labels" className="text-xs font-mono tracking-[-0.03em] uppercase opacity-60 text-foreground-secondary">Show Labels</HudLabel>
            </div>

            {/* Reset */}
            <div className="flex items-end">
              <HudButton
                variant="outline" className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs uppercase border border-border bg-black/95"
                onClick={() => {
                  setSelectedCategory("all")
                  setSearchQuery("")
                  setSize("md")
                  setColor("white")
                  setGlow("none")
                  setAnimated(false)
                  setShowLabels(false)
                  setSelectedIcon(undefined)
                }}
              >
                Reset All
              </HudButton>
            </div>
          </div>
        </div>

        <div className="w-full">
            <Image src="/svg-patterns/border-line-edge.svg" alt="Border Line Edge" width={1000} height={1000} className="w-full h-full" />
        </div>

        {/* Icon Grid */}
        <HudContainer className="p-6">
          <HudIconGrid
            icons={filteredIcons}
            columns={size === "xs" ? 10 : size === "sm" ? 8 : size === "md" ? 6 : size === "lg" ? 5 : 4}
            size={size}
            color={color}
            glow={glow}
            animated={animated}
            selectable
            selectedId={selectedIcon}
            onSelect={setSelectedIcon}
            showLabels={showLabels}
          />
        </HudContainer>

        {/* Selected Icon Details */}
        {selectedIcon && (
          <HudContainer className="p-6">
            <div className="flex items-center gap-8">
              <HudGeometricIcon
                variant={allIcons.find((i) => i.id === selectedIcon)!.variant}
                size="xl"
                color={color}
                glow={glow}
                animated={animated}
                iconId={selectedIcon}
                interactive={false}
              />
              <div className="space-y-2">
                <h3 className="text-xl font-mono tracking-[-0.03em] uppercase text-foreground-secondary">
                  {allIcons.find((i) => i.id === selectedIcon)!.variant}
                </h3>
                <p className="font-mono text-sm text-foreground-secondary/60 tracking-[-0.03em] uppercase">ID: {selectedIcon}</p>
                <p className="font-mono text-sm text-foreground-secondary/60 tracking-[-0.03em] uppercase">
                  Category: {getIconCategory(allIcons.find((i) => i.id === selectedIcon)!.variant)}
                </p>
                <div className="pt-4">
                  <code className="block rounded border border-white/20 bg-black p-4 font-mono text-xs text-cyan-400 tracking-[-0.03em]">
                    {`<HudGeometricIcon\n  variant="${allIcons.find((i) => i.id === selectedIcon)!.variant}"\n  size="${size}"\n  color="${color}"\n  glow="${glow}"\n  animated={${animated}}\n/>`}
                  </code>
                </div>
              </div>
            </div>
          </HudContainer>
        )}

        {/* Category Showcases */}
        <div className="space-y-8">
          <HudContainer className="p-6">
            <h2 className="mb-4 text-xl font-mono tracking-[-0.03em] uppercase text-foreground-secondary">3D Forms</h2>
            <div className="flex flex-wrap gap-4">
              {allIcons
                .filter((icon) => getIconCategory(icon.variant) === "3d")
                .map((icon) => (
                  <HudGeometricIcon
                    key={icon.id}
                    variant={icon.variant}
                    size="lg"
                    color="cyan"
                    glow="medium"
                    iconId={icon.id}
                  />
                ))}
            </div>
          </HudContainer>

          <HudContainer className="p-6">
            <h2 className="mb-4 text-xl font-mono tracking-[-0.03em] uppercase text-foreground-secondary">Wireframe Structures</h2>
            <div className="flex flex-wrap gap-4">
              {allIcons
                .filter((icon) => getIconCategory(icon.variant) === "wireframe")
                .map((icon) => (
                  <HudGeometricIcon
                    key={icon.id}
                    variant={icon.variant}
                    size="lg"
                    color="green"
                    glow="medium"
                    iconId={icon.id}
                  />
                ))}
            </div>
          </HudContainer>

          <HudContainer className="p-6">
            <h2 className="mb-4 text-xl font-mono tracking-[-0.03em] uppercase text-foreground-secondary">Sacred Geometry</h2>
            <div className="flex flex-wrap gap-4">
              {allIcons
                .filter((icon) => getIconCategory(icon.variant) === "sacred")
                .map((icon) => (
                  <HudGeometricIcon
                    key={icon.id}
                    variant={icon.variant}
                    size="lg"
                    color="purple"
                    glow="medium"
                    animated
                    animationType="rotate"
                    iconId={icon.id}
                  />
                ))}
            </div>
          </HudContainer>
        </div>
      </div>
    </div>
  )
}
