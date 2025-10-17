import { HudContainer } from "@/registry/sauce/ui/hud-container"
import { HudBadge } from "@/registry/sauce/ui/hud-badge"

export default function ContainersPage() {
  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="space-y-4">
          <h1 className="text-4xl font-bold uppercase tracking-wider">HUD Containers</h1>
          <p className="text-muted-foreground text-sm">
            Customizable container components with various HUD-inspired frame styles
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Default variant */}
          <HudContainer variant="default" className="h-48">
            <div className="space-y-2">
              <h3 className="text-sm font-bold uppercase">Default</h3>
              <p className="text-xs text-muted-foreground">Simple corner brackets</p>
              <HudBadge>ACTIVE</HudBadge>
            </div>
          </HudContainer>

          {/* Notched variant */}
          <HudContainer variant="notched" className="h-48">
            <div className="space-y-2">
              <h3 className="text-sm font-bold uppercase">Notched</h3>
              <p className="text-xs text-muted-foreground">Detailed corner notches</p>
              <HudBadge variant="outline">STANDBY</HudBadge>
            </div>
          </HudContainer>

          {/* Damaged variant */}
          <HudContainer variant="damaged" className="h-48">
            <div className="space-y-2">
              <h3 className="text-sm font-bold uppercase">Damaged</h3>
              <p className="text-xs text-muted-foreground">Glitchy edge effect</p>
              <HudBadge variant="destructive">ERROR</HudBadge>
            </div>
          </HudContainer>

          {/* Circular variant */}
          <HudContainer variant="circular" className="h-48">
            <div className="space-y-2">
              <h3 className="text-sm font-bold uppercase">Circular</h3>
              <p className="text-xs text-muted-foreground">Circular corner accents</p>
              <HudBadge>ONLINE</HudBadge>
            </div>
          </HudContainer>

          {/* Striped variant */}
          <HudContainer variant="striped" className="h-48">
            <div className="space-y-2">
              <h3 className="text-sm font-bold uppercase">Striped</h3>
              <p className="text-xs text-muted-foreground">Diagonal stripe corners</p>
              <HudBadge variant="outline">READY</HudBadge>
            </div>
          </HudContainer>

          {/* Panel variant */}
          <HudContainer variant="panel" className="h-48">
            <div className="space-y-2">
              <h3 className="text-sm font-bold uppercase">Panel</h3>
              <p className="text-xs text-muted-foreground">Top panel with indicators</p>
              <HudBadge>SYSTEM</HudBadge>
            </div>
          </HudContainer>

          {/* Tabbed variant */}
          <HudContainer variant="tabbed" className="h-48">
            <div className="space-y-2">
              <h3 className="text-sm font-bold uppercase">Tabbed</h3>
              <p className="text-xs text-muted-foreground">Side tab container</p>
              <HudBadge variant="outline">CONFIG</HudBadge>
            </div>
          </HudContainer>

          {/* Angular variant */}
          <HudContainer variant="angular" className="h-48">
            <div className="space-y-2">
              <h3 className="text-sm font-bold uppercase">Angular</h3>
              <p className="text-xs text-muted-foreground">Sharp angular corners</p>
              <HudBadge>LOCKED</HudBadge>
            </div>
          </HudContainer>

          {/* Accent variant */}
          <HudContainer variant="accent" className="h-48">
            <div className="space-y-2">
              <h3 className="text-sm font-bold uppercase">Accent</h3>
              <p className="text-xs text-muted-foreground">Striped accent bars</p>
              <HudBadge variant="outline">SCANNING</HudBadge>
            </div>
          </HudContainer>

          {/* Window variant */}
          <HudContainer variant="window" className="h-48">
            <div className="space-y-2">
              <h3 className="text-sm font-bold uppercase">Window</h3>
              <p className="text-xs text-muted-foreground">Window-style controls</p>
              <HudBadge>TERMINAL</HudBadge>
            </div>
          </HudContainer>

          {/* Folded variant */}
          <HudContainer variant="folded" className="h-48">
            <div className="space-y-2">
              <h3 className="text-sm font-bold uppercase">Folded</h3>
              <p className="text-xs text-muted-foreground">Folded corner design</p>
              <HudBadge variant="outline">DOCUMENT</HudBadge>
            </div>
          </HudContainer>

          {/* Labeled variant */}
          <HudContainer variant="labeled" label="DATA SCAN" className="h-48">
            <div className="space-y-2">
              <h3 className="text-sm font-bold uppercase">Labeled</h3>
              <p className="text-xs text-muted-foreground">Top label bar</p>
              <HudBadge>PROCESSING</HudBadge>
            </div>
          </HudContainer>
        </div>

        {/* Size variations */}
        <div className="space-y-4 mt-12">
          <h2 className="text-2xl font-bold uppercase tracking-wider">Corner Sizes</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <HudContainer variant="default" cornerSize="sm" className="h-32">
              <p className="text-xs">Small corners</p>
            </HudContainer>
            <HudContainer variant="default" cornerSize="md" className="h-32">
              <p className="text-xs">Medium corners (default)</p>
            </HudContainer>
            <HudContainer variant="default" cornerSize="lg" className="h-32">
              <p className="text-xs">Large corners</p>
            </HudContainer>
          </div>
        </div>

        {/* Glow effect */}
        <div className="space-y-4 mt-12">
          <h2 className="text-2xl font-bold uppercase tracking-wider">Glow Effect</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <HudContainer variant="default" className="h-32">
              <p className="text-xs">Without glow</p>
            </HudContainer>
            <HudContainer variant="default" glowEffect className="h-32">
              <p className="text-xs">With glow effect</p>
            </HudContainer>
          </div>
        </div>

        {/* Nested containers */}
        <div className="space-y-4 mt-12">
          <h2 className="text-2xl font-bold uppercase tracking-wider">Nested Containers</h2>
          <HudContainer variant="labeled" label="MISSION CONTROL" glowEffect className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <HudContainer variant="panel" className="h-40">
                <div className="space-y-2">
                  <h4 className="text-xs font-bold uppercase">System Status</h4>
                  <div className="space-y-1 text-[10px]">
                    <div className="flex justify-between">
                      <span>CPU</span>
                      <span>45%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Memory</span>
                      <span>67%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Network</span>
                      <span>89%</span>
                    </div>
                  </div>
                </div>
              </HudContainer>
              <HudContainer variant="window" className="h-40">
                <div className="space-y-2">
                  <h4 className="text-xs font-bold uppercase">Terminal Output</h4>
                  <div className="space-y-1 text-[10px] text-muted-foreground font-mono">
                    <div>$ system.init()</div>
                    <div>{">"} Loading modules...</div>
                    <div>{">"} All systems operational</div>
                  </div>
                </div>
              </HudContainer>
            </div>
          </HudContainer>
        </div>
      </div>
    </div>
  )
}
