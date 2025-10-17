import { HudButton } from "@/registry/sauce/ui/hud-button"
import { HudCard, HudCardContent, HudCardHeader, HudCardTitle, HudCardDescription } from "@/registry/sauce/ui/hud-card"
import { HudContainer } from "@/registry/sauce/ui/hud-container"
import { ArrowRight, Download, Settings, Zap } from "lucide-react"

export default function ButtonsPage() {
  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header */}
        <HudContainer variant="default" className="p-8">
          <div className="space-y-2">
            <h1 className="text-4xl font-bold font-mono uppercase tracking-wider">Button Components</h1>
            <p className="text-muted-foreground font-sans">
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
                <HudButton variant="default">Default</HudButton>
                <HudButton variant="outline">Outline</HudButton>
                <HudButton variant="ghost">Ghost</HudButton>
                <HudButton variant="hud">HUD</HudButton>
                <HudButton variant="destructive">Destructive</HudButton>
                <HudButton variant="link">Link</HudButton>
                <HudButton variant="chamfered">Chamfered</HudButton>
                <HudButton variant="reticle">Reticle</HudButton>
              </div>
            </HudCardContent>
          </HudCard>
        </section>

        {/* Button Sizes */}
        <section className="space-y-6">
          <HudCard>
            <HudCardHeader>
              <HudCardTitle>Button Sizes</HudCardTitle>
              <HudCardDescription>Size variations and corner bracket options</HudCardDescription>
            </HudCardHeader>
            <HudCardContent>
              <div className="flex flex-wrap items-center gap-4">
                <HudButton size="sm">Small</HudButton>
                <HudButton size="default">Default</HudButton>
                <HudButton size="lg">Large</HudButton>
                <HudButton size="icon">
                  <Settings />
                </HudButton>
              </div>
            </HudCardContent>
          </HudCard>
        </section>

        {/* Chamfered Buttons */}
        <section className="space-y-6">
          <HudCard>
            <HudCardHeader>
              <HudCardTitle>Chamfered Buttons</HudCardTitle>
              <HudCardDescription>Buttons with angled corners for a technical aesthetic</HudCardDescription>
            </HudCardHeader>
            <HudCardContent>
              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-mono uppercase tracking-wider mb-4 text-muted-foreground">
                    Chamfer Positions
                  </h3>
                  <div className="flex flex-wrap gap-4">
                    <HudButton variant="chamfered" chamfer="top-right">
                      Top Right
                    </HudButton>
                    <HudButton variant="chamfered" chamfer="top-left">
                      Top Left
                    </HudButton>
                    <HudButton variant="chamfered" chamfer="bottom-right">
                      Bottom Right
                    </HudButton>
                    <HudButton variant="chamfered" chamfer="bottom-left">
                      Bottom Left
                    </HudButton>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-mono uppercase tracking-wider mb-4 text-muted-foreground">
                    Chamfered with Different Variants
                  </h3>
                  <div className="flex flex-wrap gap-4">
                    <HudButton variant="default" chamfer="top-right">
                      Default
                    </HudButton>
                    <HudButton variant="outline" chamfer="top-right">
                      Outline
                    </HudButton>
                    <HudButton variant="hud" chamfer="top-right">
                      HUD
                    </HudButton>
                    <HudButton variant="destructive" chamfer="top-right">
                      Destructive
                    </HudButton>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-mono uppercase tracking-wider mb-4 text-muted-foreground">
                    Chamfered Sizes
                  </h3>
                  <div className="flex flex-wrap items-center gap-4">
                    <HudButton variant="chamfered" chamfer="top-right" size="sm">
                      Small
                    </HudButton>
                    <HudButton variant="chamfered" chamfer="top-right" size="default">
                      Default
                    </HudButton>
                    <HudButton variant="chamfered" chamfer="top-right" size="lg">
                      Large
                    </HudButton>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-mono uppercase tracking-wider mb-4 text-muted-foreground">
                    Chamfered with Icons
                  </h3>
                  <div className="flex flex-wrap gap-4">
                    <HudButton variant="chamfered" chamfer="top-right">
                      <Download />
                      Download
                    </HudButton>
                    <HudButton variant="chamfered" chamfer="top-right">
                      Continue
                      <ArrowRight />
                    </HudButton>
                    <HudButton variant="chamfered" chamfer="top-right">
                      <Zap />
                      Quick Action
                    </HudButton>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-mono uppercase tracking-wider mb-4 text-muted-foreground">
                    Chamfered States
                  </h3>
                  <div className="flex flex-wrap gap-4">
                    <HudButton variant="chamfered" chamfer="top-right">
                      Normal
                    </HudButton>
                    <HudButton variant="chamfered" chamfer="top-right" disabled>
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
              <HudCardTitle>Corner Brackets</HudCardTitle>
              <HudCardDescription>HUD-style corner bracket decorations</HudCardDescription>
            </HudCardHeader>
            <HudCardContent>
              <div className="flex flex-wrap gap-4">
                <HudButton variant="hud" corners="all">
                  All Corners
                </HudButton>
                <HudButton variant="hud" corners="top">
                  Top Corners
                </HudButton>
                <HudButton variant="hud" corners="bottom">
                  Bottom Corners
                </HudButton>
                <HudButton variant="outline" corners="all">
                  Outline + Corners
                </HudButton>
                <HudButton variant="reticle">
                   Reticle
                </HudButton>
              </div>
            </HudCardContent>
          </HudCard>
        </section>

        {/* With Icons */}
        <section className="space-y-6">
          <HudCard>
            <HudCardHeader>
              <HudCardTitle>Buttons with Icons</HudCardTitle>
              <HudCardDescription>Icon placement and combinations</HudCardDescription>
            </HudCardHeader>
            <HudCardContent>
              <div className="flex flex-wrap gap-4">
                <HudButton variant="hud" corners="all">
                  <Download />
                  Download
                </HudButton>
                <HudButton variant="outline" corners="all">
                  Continue
                  <ArrowRight />
                </HudButton>
                <HudButton variant="default">
                  <Zap />
                  Quick Action
                </HudButton>
                <HudButton variant="hud" size="icon" corners="all">
                  <Settings />
                </HudButton>
              </div>
            </HudCardContent>
          </HudCard>
        </section>

        {/* Usage Example */}
        <section className="space-y-6">
          <HudCard>
            <HudCardHeader>
              <HudCardTitle>Usage Example</HudCardTitle>
              <HudCardDescription>Code examples for implementing buttons</HudCardDescription>
            </HudCardHeader>
            <HudCardContent>
              <div className="space-y-4">
                <div>
                  <h3 className="text-sm font-mono uppercase tracking-wider mb-2 text-muted-foreground">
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
              </div>
            </HudCardContent>
          </HudCard>
        </section>
      </div>
    </div>
  )
}
