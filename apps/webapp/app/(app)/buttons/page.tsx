import { HudButton, FramedButton, CorneredButton } from "@/registry/sauce/ui/hud-button"
import { HudCard, HudCardContent, HudCardHeader, HudCardTitle, HudCardDescription } from "@/registry/sauce/ui/hud-card"
import { HudContainer } from "@/registry/sauce/ui/hud-container"
import { ArrowRight, Download, Settings, Zap } from "lucide-react"

export default function ButtonsPage() {
  return (
    <div className="min-h-screen bg-background p-8 pt-[100px]">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header */}
        <HudContainer variant="default" className="p-8">
          <div className="space-y-2">
            <h1 className="text-4xl font-bold font-mono uppercase tracking-wider">Button Components</h1>
            <p className="text-muted-foreground font-mono tracking-[-0.03em] text-xs uppercase">
              Comprehensive showcase of all HudButton variants, sizes, and styling options
            </p>
          </div>
        </HudContainer>

        {/* Button Variants */}
        <section className="space-y-6">
          <HudCard>
            <HudCardHeader>
              <HudCardTitle>Button Variants</HudCardTitle>
              <HudCardDescription>Different button styles for various use cases</HudCardDescription>
            </HudCardHeader>
            <HudCardContent>
              <div className="flex flex-wrap gap-4">
                <HudButton variant="default" className="font-mono text-xs uppercase tracking-[-0.03em]">Default</HudButton>
                <HudButton variant="outline" className="font-mono text-xs uppercase tracking-[-0.03em]">Outline</HudButton>
                <HudButton variant="ghost" className="font-mono text-xs uppercase tracking-[-0.03em]">Ghost</HudButton>
                <HudButton variant="hud" className="font-mono text-xs uppercase tracking-[-0.03em]">HUD</HudButton>
                <CorneredButton className="font-mono text-xs uppercase tracking-[-0.03em]">Cornered</CorneredButton>
                <HudButton variant="destructive" className="font-mono text-xs uppercase tracking-[-0.03em]">Destructive</HudButton>
                <HudButton variant="link" className="font-mono text-xs uppercase tracking-[-0.03em]">Link</HudButton>
                <HudButton variant="chamfered" className="font-mono text-xs uppercase tracking-[-0.03em]">Chamfered</HudButton>
                <HudButton variant="reticle" className="font-mono text-xs uppercase tracking-[-0.03em]">Reticle</HudButton>
                <HudButton variant="framed" className="font-mono text-xs uppercase tracking-[-0.03em]">Framed</HudButton>
              </div>
            </HudCardContent>
          </HudCard>
        </section>

        {/* FUI/HUD Variants */}
        <section className="space-y-6">
          <HudCard>
            <HudCardHeader>
              <HudCardTitle>FUI/HUD Button Variants</HudCardTitle>
              <HudCardDescription>Futuristic and tactical HUD-style button designs</HudCardDescription>
            </HudCardHeader>
            <HudCardContent>
              <div className="space-y-8">
                <div>
                  <h3 className="text-sm font-mono uppercase tracking-wider mb-4 text-muted-foreground">
                    Animated Effects
                  </h3>
                  <div className="flex flex-wrap gap-4 p-8 bg-black/20 rounded">
                    <HudButton variant="scanline" className="font-mono text-xs uppercase tracking-[-0.03em]">Scanline</HudButton>
                    <HudButton variant="hologram" className="font-mono text-xs uppercase tracking-[-0.03em]">Hologram</HudButton>
                    <HudButton variant="pulse" className="font-mono text-xs uppercase tracking-[-0.03em]">Pulse</HudButton>
                    <HudButton variant="glitch" className="font-mono text-xs uppercase tracking-[-0.03em]">Glitch</HudButton>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-mono uppercase tracking-wider mb-4 text-muted-foreground">
                    Frame Styles
                  </h3>
                  <div className="flex flex-wrap gap-4 p-8 bg-black/20 rounded">
                    <HudButton variant="bracketed" className="font-mono text-xs uppercase tracking-[-0.03em]">Bracketed</HudButton>
                    <HudButton variant="segmented" className="font-mono text-xs uppercase tracking-[-0.03em]">Segmented</HudButton>
                    <HudButton variant="wireframe" className="font-mono text-xs uppercase tracking-[-0.03em]">Wireframe</HudButton>
                    <HudButton variant="grid" className="font-mono text-xs uppercase tracking-[-0.03em]">Grid</HudButton>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-mono uppercase tracking-wider mb-4 text-muted-foreground">
                    Shape Variants
                  </h3>
                  <div className="flex flex-wrap gap-4 p-8 bg-black/20 rounded">
                    <HudButton variant="notched" className="font-mono text-xs uppercase tracking-[-0.03em]">Notched</HudButton>
                    <HudButton variant="hexagonal" className="font-mono text-xs uppercase tracking-[-0.03em]">Hexagonal</HudButton>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-mono uppercase tracking-wider mb-4 text-muted-foreground">
                    Themed Variants
                  </h3>
                  <div className="flex flex-wrap gap-4 p-8 bg-black/20 rounded">
                    <HudButton variant="terminal" className="font-mono text-xs uppercase tracking-[-0.03em]">Terminal</HudButton>
                    <HudButton variant="tactical" className="font-mono text-xs uppercase tracking-[-0.03em]">Tactical</HudButton>
                  </div>
                </div>
              </div>
            </HudCardContent>
          </HudCard>
        </section>

        {/* FUI/HUD Variants with Icons */}
        <section className="space-y-6">
          <HudCard>
            <HudCardHeader>
              <HudCardTitle className="font-mono tracking-[-0.03em] text-primary/90">FUI/HUD Variants with Icons</HudCardTitle>
              <HudCardDescription className="font-mono tracking-[-0.03em] text-xs uppercase">Futuristic button styles with icon combinations</HudCardDescription>
            </HudCardHeader>
            <HudCardContent>
              <div className="space-y-6">
                <div className="flex flex-wrap gap-4 p-8 bg-black/20 rounded">
                  <HudButton variant="scanline" className="font-mono text-xs uppercase tracking-[-0.03em]">
                    <Zap className="size-4 text-foreground-secondary" />
                    Scan
                  </HudButton>
                  <HudButton variant="hologram" className="font-mono text-xs uppercase tracking-[-0.03em]">
                    <Settings className="size-4 text-foreground-secondary" />
                    Project
                  </HudButton>
                  <HudButton variant="bracketed" className="font-mono text-xs uppercase tracking-[-0.03em]">
                    <Download className="size-4 text-foreground-secondary" />
                    Extract
                  </HudButton>
                  <HudButton variant="tactical" className="font-mono text-xs uppercase tracking-[-0.03em]">
                    Deploy
                    <ArrowRight className="size-4 text-foreground-secondary" />
                  </HudButton>
                  <HudButton variant="terminal" className="font-mono text-xs uppercase tracking-[-0.03em]">
                    $ Run Script
                  </HudButton>
                  <HudButton variant="grid" className="font-mono text-xs uppercase tracking-[-0.03em]">
                    <Settings className="size-4 text-foreground-secondary" />
                    Grid View
                  </HudButton>
                  <HudButton variant="wireframe" className="font-mono text-xs uppercase tracking-[-0.03em]">
                    3D Model
                    <ArrowRight className="size-4 text-foreground-secondary" />
                  </HudButton>
                  <HudButton variant="segmented" className="font-mono text-xs uppercase tracking-[-0.03em]">
                    <Zap className="size-4 text-foreground-secondary" />
                    Power
                  </HudButton>
                </div>
              </div>
            </HudCardContent>
          </HudCard>
        </section>

        {/* Framed Buttons */}
        <section className="space-y-6">
          <HudCard>
            <HudCardHeader>
              <HudCardTitle className="font-mono tracking-[-0.03em] text-primary/90">Framed Buttons</HudCardTitle>
              <HudCardDescription className="font-mono tracking-[-0.03em] text-xs uppercase">Tactical HUD-style buttons with corner brackets and dashed borders</HudCardDescription>
            </HudCardHeader>
            <HudCardContent>
              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-mono uppercase tracking-wider mb-4 text-muted-foreground">
                    Basic Framed Buttons
                  </h3>
                  <div className="flex flex-wrap gap-8 p-8 bg-black/20 rounded">
                    <HudButton variant="framed" className="font-mono text-xs uppercase tracking-[-0.03em]">Menu</HudButton>
                    <FramedButton className="font-mono text-xs uppercase tracking-[-0.03em]">Mission</FramedButton>
                    <FramedButton className="font-mono text-xs uppercase tracking-[-0.03em]">Tactical</FramedButton>
                    <FramedButton className="font-mono text-xs uppercase tracking-[-0.03em]">Systems</FramedButton>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-mono uppercase tracking-wider mb-4 text-muted-foreground">
                    Framed Button Sizes
                  </h3>
                  <div className="flex flex-wrap items-center gap-8 p-8 bg-black/20 rounded">
                    <FramedButton size="xs" className="font-mono text-[10px] uppercase tracking-[-0.03em]">Small</FramedButton>
                    <FramedButton size="sm" className="font-mono text-xs uppercase tracking-[-0.03em]">Small</FramedButton>
                    <FramedButton size="default" className="font-mono text-sm uppercase tracking-[-0.03em]">Default</FramedButton>
                    <FramedButton size="lg" className="font-mono text-lg uppercase tracking-[-0.03em]">Large</FramedButton>
                  </div>
                </div>

                <div>
                  <h3 className="font-mono tracking-[-0.03em] mb-4 text-primary/90">
                    Framed with Icons
                  </h3>
                  <div className="flex flex-wrap gap-8 p-8 bg-black/20 rounded">
                    <FramedButton className="font-mono text-xs uppercase tracking-[-0.03em]">
                      <Download className="size-4 text-foreground-secondary" />
                      Download
                    </FramedButton>
                    <FramedButton className="font-mono text-xs uppercase tracking-[-0.03em]">
                      Deploy
                      <ArrowRight className="size-4 text-foreground-secondary" />
                    </FramedButton>
                    <FramedButton className="font-mono text-xs uppercase tracking-[-0.03em]">
                      <Zap className="size-4 text-foreground-secondary" />
                      Activate
                    </FramedButton>
                  </div>
                </div>
              </div>
            </HudCardContent>
          </HudCard>
        </section>

        {/* Button Sizes */}
        <section className="space-y-6">
          <HudCard>
            <HudCardHeader>
              <HudCardTitle className="font-mono tracking-[-0.03em] text-primary/90">Button Sizes</HudCardTitle>
              <HudCardDescription className="font-mono tracking-[-0.03em] text-xs uppercase">Size variations and corner bracket options</HudCardDescription>
            </HudCardHeader>
            <HudCardContent>
              <div className="flex flex-wrap items-center gap-4">
                <HudButton size="sm" className="font-mono text-xs uppercase tracking-[-0.03em]">Small</HudButton>
                <HudButton size="default" className="font-mono text-xs uppercase tracking-[-0.03em]">Default</HudButton>
                <HudButton size="lg" className="font-mono text-xs uppercase tracking-[-0.03em]">Large</HudButton>
                <HudButton size="icon" className="font-mono text-xs uppercase tracking-[-0.03em]">
                  <Settings className="size-4 text-foreground-secondary" />
                </HudButton>
              </div>
            </HudCardContent>
          </HudCard>
        </section>

        {/* Chamfered Buttons */}
        <section className="space-y-6">
          <HudCard>
            <HudCardHeader>
              <HudCardTitle className="font-mono tracking-[-0.03em] text-primary/90">Chamfered Buttons</HudCardTitle>
              <HudCardDescription className="font-mono tracking-[-0.03em] text-xs uppercase">Buttons with angled corners for a technical aesthetic</HudCardDescription>
            </HudCardHeader>
            <HudCardContent>
              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-mono uppercase tracking-wider mb-4 text-muted-foreground">
                    Chamfer Positions
                  </h3>
                  <div className="flex flex-wrap gap-4">
                    <HudButton variant="chamfered" chamfer="top-right" className="font-mono text-xs uppercase tracking-[-0.03em]">
                      Top Right
                    </HudButton>
                    <HudButton variant="chamfered" chamfer="top-left" className="font-mono text-xs uppercase tracking-[-0.03em]">
                      Top Left
                    </HudButton>
                    <HudButton variant="chamfered" chamfer="bottom-right" className="font-mono text-xs uppercase tracking-[-0.03em]">
                      Bottom Right
                    </HudButton>
                    <HudButton variant="chamfered" chamfer="bottom-left" className="font-mono text-xs uppercase tracking-[-0.03em]">
                      Bottom Left
                    </HudButton>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-mono uppercase tracking-wider mb-4 text-muted-foreground">
                    Chamfered with Different Variants
                  </h3>
                  <div className="flex flex-wrap gap-4">
                    <HudButton variant="default" chamfer="top-right" className="font-mono text-xs uppercase tracking-[-0.03em]">
                      Default
                    </HudButton>
                    <HudButton variant="outline" chamfer="top-right" className="font-mono text-xs uppercase tracking-[-0.03em]">
                      Outline
                    </HudButton>
                    <HudButton variant="hud" chamfer="top-right" className="font-mono text-xs uppercase tracking-[-0.03em]">
                      HUD
                    </HudButton>
                    <HudButton variant="destructive" chamfer="top-right" className="font-mono text-xs uppercase tracking-[-0.03em]">
                      Destructive
                    </HudButton>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-mono uppercase tracking-wider mb-4 text-muted-foreground">
                    Chamfered Sizes
                  </h3>
                  <div className="flex flex-wrap items-center gap-4">
                    <HudButton variant="chamfered" chamfer="top-right" size="sm" className="font-mono text-xs uppercase tracking-[-0.03em]">
                      Small
                    </HudButton>
                    <HudButton variant="chamfered" chamfer="top-right" size="default" className="font-mono text-xs uppercase tracking-[-0.03em]">
                      Default
                    </HudButton>
                    <HudButton variant="chamfered" chamfer="top-right" size="lg" className="font-mono text-xs uppercase tracking-[-0.03em]">
                      Large
                    </HudButton>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-mono uppercase tracking-wider mb-4 text-muted-foreground">
                    Chamfered with Icons
                  </h3>
                  <div className="flex flex-wrap gap-4">
                    <HudButton variant="chamfered" chamfer="top-right" className="font-mono text-xs uppercase tracking-[-0.03em]">
                      <Download className="size-4 text-foreground-secondary" />
                      Download
                    </HudButton>
                    <HudButton variant="chamfered" chamfer="top-right" className="font-mono text-xs uppercase tracking-[-0.03em]">
                      Continue
                      <ArrowRight className="size-4 text-foreground-secondary" />
                    </HudButton>
                    <HudButton variant="chamfered" chamfer="top-right" className="font-mono text-xs uppercase tracking-[-0.03em]">
                      <Zap className="size-4 text-foreground-secondary" />
                      Quick Action
                    </HudButton>
                    <HudButton variant="default" className="w-full">

                    </HudButton>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-mono uppercase tracking-wider mb-4 text-muted-foreground">
                    Chamfered States
                  </h3>
                  <div className="flex flex-wrap gap-4">
                    <HudButton variant="chamfered" chamfer="top-right" className="font-mono text-xs uppercase tracking-[-0.03em]">
                      Normal
                    </HudButton>
                    <HudButton variant="chamfered" chamfer="top-right" disabled className="font-mono text-xs uppercase tracking-[-0.03em]">
                      Disabled
                    </HudButton>
                  </div>
                </div>
              </div>
            </HudCardContent>
          </HudCard>
        </section>

        {/* Corner Brackets */}
        <section className="space-y-6 relative">
          <HudCard>
            <HudCardHeader>
              <HudCardTitle className="font-mono tracking-[-0.03em] text-primary/90">Corner Brackets</HudCardTitle>
              <HudCardDescription className="font-mono tracking-[-0.03em] text-xs uppercase">HUD-style corner bracket decorations</HudCardDescription>
            </HudCardHeader>
            <HudCardContent>
              <div className="flex flex-wrap gap-4">
                <HudButton variant="hud" corners="all" className="font-mono text-xs uppercase tracking-[-0.03em]">
                  All Corners
                </HudButton>
                <HudButton variant="hud" corners="top" className="font-mono text-xs uppercase tracking-[-0.03em]">
                  Top Corners
                </HudButton>
                <HudButton variant="hud" corners="bottom" className="font-mono text-xs uppercase tracking-[-0.03em]">
                  Bottom Corners
                </HudButton>
                <HudButton variant="outline" corners="all" className="font-mono text-xs uppercase tracking-[-0.03em]">
                  Outline + Corners
                </HudButton>
                <HudButton variant="reticle" className="font-mono text-xs uppercase tracking-[-0.03em]">
                  Reticle
                </HudButton>
              </div>
            </HudCardContent>
          </HudCard>
        </section>

        {/* Cornered Variant */}
        <section className="space-y-6">
          <HudCard>
            <HudCardHeader>
              <HudCardTitle className="font-mono tracking-[-0.03em] text-primary/90">Cornered Variant</HudCardTitle>
              <HudCardDescription className="font-mono tracking-[-0.03em] text-xs uppercase">Minimal buttons with transparent border and L-shaped corner brackets</HudCardDescription>
            </HudCardHeader>
            <HudCardContent>
              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-mono uppercase tracking-wider mb-4 text-muted-foreground">
                    Basic Examples
                  </h3>
                  <div className="flex flex-wrap gap-4 p-8 bg-black/20 rounded">
                    <CorneredButton className="font-mono text-xs uppercase tracking-[-0.03em]">
                      Mission
                    </CorneredButton>
                    <CorneredButton className="font-mono text-xs uppercase tracking-[-0.03em]">
                      Systems
                    </CorneredButton>
                    <CorneredButton className="font-mono text-xs uppercase tracking-[-0.03em]">
                      Deploy
                    </CorneredButton>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-mono uppercase tracking-wider mb-4 text-muted-foreground">
                    With Icons
                  </h3>
                  <div className="flex flex-wrap gap-4 p-8 bg-black/20 rounded">
                    <CorneredButton className="font-mono text-xs uppercase tracking-[-0.03em]">
                      <Download className="size-4 text-foreground-secondary" />
                      Download
                    </CorneredButton>
                    <CorneredButton className="font-mono text-xs uppercase tracking-[-0.03em]">
                      Continue
                      <ArrowRight className="size-4 text-foreground-secondary" />
                    </CorneredButton>
                    <CorneredButton size="icon" className="font-mono text-xs uppercase tracking-[-0.03em]">
                      <Settings className="size-4 text-foreground-secondary" />
                    </CorneredButton>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-mono uppercase tracking-wider mb-4 text-muted-foreground">
                    Sizes
                  </h3>
                  <div className="flex flex-wrap items-center gap-4 p-8 bg-black/20 rounded">
                    <CorneredButton size="sm" className="font-mono text-xs uppercase tracking-[-0.03em]">
                      Small
                    </CorneredButton>
                    <CorneredButton size="default" className="font-mono text-xs uppercase tracking-[-0.03em]">
                      Default
                    </CorneredButton>
                    <CorneredButton size="lg" className="font-mono text-xs uppercase tracking-[-0.03em]">
                      Large
                    </CorneredButton>
                  </div>
                </div>
              </div>
            </HudCardContent>
          </HudCard>
        </section>

        {/* With Icons */}
        <section className="space-y-6">
          <HudCard>
            <HudCardHeader>
              <HudCardTitle className="font-mono tracking-[-0.03em] text-primary/90">Buttons with Icons</HudCardTitle>
              <HudCardDescription className="font-mono tracking-[-0.03em] text-xs uppercase">Icon placement and combinations</HudCardDescription>
            </HudCardHeader>
            <HudCardContent>
              <div className="flex flex-wrap gap-4">
                <HudButton variant="hud" corners="all" className="font-mono text-xs uppercase tracking-[-0.03em]">
                  <Download className="size-4 text-foreground-secondary" />
                  Download
                </HudButton>
                <HudButton variant="outline" corners="all" className="font-mono text-xs uppercase tracking-[-0.03em]">
                  Continue
                  <ArrowRight className="size-4 text-foreground-secondary" />
                </HudButton>
                <HudButton variant="default" className="font-mono text-xs uppercase tracking-[-0.03em]">
                  <Zap className="size-4 text-foreground-secondary" />
                  Quick Action
                </HudButton>
                <HudButton variant="hud" size="icon" corners="all" className="font-mono text-xs uppercase tracking-[-0.03em]">
                  <Settings className="size-4 text-foreground-secondary" />
                </HudButton>
              </div>
            </HudCardContent>
          </HudCard>
        </section>

        {/* Usage Example */}
        <section className="space-y-6">
          <HudCard>
            <HudCardHeader>
              <HudCardTitle className="font-mono tracking-[-0.03em] text-primary/90">Usage Example</HudCardTitle>
              <HudCardDescription className="font-mono tracking-[-0.03em] text-xs uppercase">Code examples for implementing buttons</HudCardDescription>
            </HudCardHeader>
            <HudCardContent>
              <div className="space-y-4">
                <div>
                  <h3 className="text-sm font-mono uppercase tracking-[-0.03em] mb-2 text-muted-foreground">
                    Cornered Button (Transparent with L-Shaped Corner Brackets)
                  </h3>
                  <pre className="bg-black/50 p-4 rounded border border-foreground/20 text-xs overflow-x-auto">
                    <code className="text-white">{`<CorneredButton>
  Mission
</CorneredButton>`}</code>
                  </pre>
                </div>

                <div>
                  <h3 className="text-sm font-mono uppercase tracking-[-0.03em] mb-2 text-muted-foreground">
                    Basic Chamfered Button
                  </h3>
                  <pre className="bg-black/50 p-4 rounded border border-foreground/20 text-xs overflow-x-auto">
                    <code className="text-white">{`<HudButton variant="chamfered" chamfer="top-right">
  All Assets
</HudButton>`}</code>
                  </pre>
                </div>

                <div>
                  <h3 className="text-sm font-mono uppercase tracking-wider mb-2 text-muted-foreground">
                    Chamfered with Icon
                  </h3>
                  <pre className="bg-black/50 p-4 rounded border border-foreground/20 text-xs overflow-x-auto">
                    <code className="text-white">{`<HudButton variant="chamfered" chamfer="top-right">
  <Download />
  Download Assets
</HudButton>`}</code>
                  </pre>
                </div>

                <div>
                  <h3 className="text-sm font-mono uppercase tracking-wider mb-2 text-muted-foreground">
                    Different Chamfer Positions
                  </h3>
                  <pre className="bg-black/50 p-4 rounded border border-foreground/20 text-xs overflow-x-auto">
                    <code className="text-white">{`<HudButton variant="chamfered" chamfer="top-left">Top Left</HudButton>
<HudButton variant="chamfered" chamfer="bottom-right">Bottom Right</HudButton>
<HudButton variant="chamfered" chamfer="bottom-left">Bottom Left</HudButton>`}</code>
                  </pre>
                </div>

                <div>
                  <h3 className="text-sm font-mono uppercase tracking-wider mb-2 text-muted-foreground">
                    Framed Button (Tactical HUD Style)
                  </h3>
                  <pre className="bg-black/50 p-4 rounded border border-foreground/20 text-xs overflow-x-auto">
                    <code className="text-white">{`<HudButton variant="framed">Menu</HudButton>

// Or use the FramedButton component for all 4 corners
<FramedButton>
  Mission Brief
</FramedButton>`}</code>
                  </pre>
                </div>

                <div>
                  <h3 className="text-sm font-mono uppercase tracking-wider mb-2 text-muted-foreground">
                    FUI/HUD Variants
                  </h3>
                  <pre className="bg-black/50 p-4 rounded border border-foreground/20 text-xs overflow-x-auto">
                    <code className="text-white">{`// Animated Effects
<HudButton variant="scanline">Scanning</HudButton>
<HudButton variant="hologram">Project</HudButton>
<HudButton variant="pulse">Alert</HudButton>
<HudButton variant="glitch">Error</HudButton>

// Frame Styles
<HudButton variant="bracketed">Status</HudButton>
<HudButton variant="segmented">Module</HudButton>
<HudButton variant="wireframe">3D View</HudButton>
<HudButton variant="grid">Grid</HudButton>

// Shape Variants
<HudButton variant="notched">Notched</HudButton>
<HudButton variant="hexagonal">Hex</HudButton>

// Themed Variants
<HudButton variant="terminal">$ Execute</HudButton>
<HudButton variant="tactical">● Deploy</HudButton>`}</code>
                  </pre>
                </div>
              </div>
            </HudCardContent>
          </HudCard>
        </section>
      </div>
    </div>
  )
}
