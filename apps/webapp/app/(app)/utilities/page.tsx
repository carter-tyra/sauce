"use client"

import { HudContainer } from "@/registry/sauce/ui/hud-container"
import { HudCodeBlock } from "@/registry/sauce/ui/hud-code-block"
import { HudKbd } from "@/registry/sauce/ui/hud-kbd"
import { HudSeparator } from "@/registry/sauce/ui/hud-separator"
import { HudScrollArea } from "@/registry/sauce/ui/hud-scroll-area"

const sampleCode = `import { HudButton } from "@/components/sauce/hud-button"

export default function MissionControl() {
  const [status, setStatus] = useState("active")
  
  return (
    <div className="space-y-4">
      <HudButton 
        variant="hud" 
        corners="all"
        onClick={() => setStatus("complete")}
      >
        Complete Mission
      </HudButton>
    </div>
  )
}`

const longContent = Array.from({ length: 50 }, (_, i) => `Line ${i + 1}: Mission log entry...`).join("\n")

export default function UtilitiesPage() {
  return (
    <div className="min-h-screen bg-black p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <HudContainer variant="panel" className="p-6">
          <h1 className="text-3xl font-bold text-white mb-2">Utility Components</h1>
          <p className="text-white/60">CodeBlock, Kbd, Separator, and ScrollArea components</p>
        </HudContainer>

        {/* Code Block */}
        <HudContainer variant="default" className="p-6 space-y-6">
          <h2 className="text-xl font-bold text-white mb-4">HudCodeBlock</h2>

          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-bold text-white/80 mb-3">With Line Numbers</h3>
              <HudCodeBlock code={sampleCode} language="typescript" />
            </div>

            <div>
              <h3 className="text-sm font-bold text-white/80 mb-3">Without Line Numbers</h3>
              <HudCodeBlock code="npm install @sauceui/components" language="bash" showLineNumbers={false} />
            </div>

            <div>
              <h3 className="text-sm font-bold text-white/80 mb-3">With Highlighted Lines</h3>
              <HudCodeBlock code={sampleCode} language="typescript" highlightLines={[3, 6, 7, 8, 9, 10, 11]} />
            </div>
          </div>
        </HudContainer>

        {/* Kbd */}
        <HudContainer variant="default" className="p-6 space-y-6">
          <h2 className="text-xl font-bold text-white mb-4">HudKbd</h2>

          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-bold text-white/80 mb-3">Single Keys</h3>
              <div className="flex flex-wrap gap-2">
                <HudKbd>Ctrl</HudKbd>
                <HudKbd>Alt</HudKbd>
                <HudKbd>Shift</HudKbd>
                <HudKbd>Enter</HudKbd>
                <HudKbd>Esc</HudKbd>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-bold text-white/80 mb-3">Key Combinations</h3>
              <div className="flex flex-wrap gap-4">
                <HudKbd keys={["Ctrl", "C"]} />
                <HudKbd keys={["Ctrl", "V"]} />
                <HudKbd keys={["Ctrl", "Shift", "P"]} />
                <HudKbd keys={["⌘", "K"]} />
              </div>
            </div>

            <div>
              <h3 className="text-sm font-bold text-white/80 mb-3">Sizes</h3>
              <div className="flex flex-wrap items-center gap-2">
                <HudKbd size="sm">Sm</HudKbd>
                <HudKbd size="md">Md</HudKbd>
                <HudKbd size="lg">Lg</HudKbd>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-bold text-white/80 mb-3">Variants</h3>
              <div className="flex flex-wrap gap-2">
                <HudKbd variant="default">Default</HudKbd>
                <HudKbd variant="outline">Outline</HudKbd>
                <HudKbd variant="solid">Solid</HudKbd>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-bold text-white/80 mb-3">Usage Example</h3>
              <div className="text-sm text-white/80">
                Press <HudKbd keys={["Ctrl", "K"]} /> to open the command palette, or <HudKbd>Esc</HudKbd> to close it.
              </div>
            </div>
          </div>
        </HudContainer>

        {/* Separator */}
        <HudContainer variant="default" className="p-6 space-y-6">
          <h2 className="text-xl font-bold text-white mb-4">HudSeparator</h2>

          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-bold text-white/80 mb-3">Horizontal Separators</h3>
              <div className="space-y-4">
                <div>
                  <div className="text-xs text-white/60 mb-2">Default</div>
                  <HudSeparator />
                </div>
                <div>
                  <div className="text-xs text-white/60 mb-2">Dashed</div>
                  <HudSeparator variant="dashed" />
                </div>
                <div>
                  <div className="text-xs text-white/60 mb-2">Dotted</div>
                  <HudSeparator variant="dotted" />
                </div>
                <div>
                  <div className="text-xs text-white/60 mb-2">Gradient</div>
                  <HudSeparator variant="gradient" />
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-bold text-white/80 mb-3">Vertical Separators</h3>
              <div className="flex items-center gap-4 h-20">
                <div className="text-sm text-white">Section 1</div>
                <HudSeparator orientation="vertical" />
                <div className="text-sm text-white">Section 2</div>
                <HudSeparator orientation="vertical" variant="dashed" />
                <div className="text-sm text-white">Section 3</div>
                <HudSeparator orientation="vertical" variant="gradient" />
                <div className="text-sm text-white">Section 4</div>
              </div>
            </div>
          </div>
        </HudContainer>

        {/* Scroll Area */}
        <HudContainer variant="default" className="p-6 space-y-6">
          <h2 className="text-xl font-bold text-white mb-4">HudScrollArea</h2>

          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-bold text-white/80 mb-3">Vertical Scroll</h3>
              <HudScrollArea maxHeight={200} className="bg-black/50 border-2 border-white/20 hud-corners p-4">
                <pre className="text-sm text-white/80 whitespace-pre-wrap">{longContent}</pre>
              </HudScrollArea>
            </div>

            <div>
              <h3 className="text-sm font-bold text-white/80 mb-3">Horizontal Scroll</h3>
              <HudScrollArea orientation="horizontal" className="bg-black/50 border-2 border-white/20 hud-corners p-4">
                <div className="text-sm text-white/80 whitespace-nowrap">
                  {Array.from({ length: 20 }, (_, i) => `Column ${i + 1}`).join(" | ")}
                </div>
              </HudScrollArea>
            </div>

            <div>
              <h3 className="text-sm font-bold text-white/80 mb-3">Both Directions</h3>
              <HudScrollArea
                orientation="both"
                maxHeight={200}
                className="bg-black/50 border-2 border-white/20 hud-corners p-4"
              >
                <div className="space-y-2">
                  {Array.from({ length: 30 }, (_, i) => (
                    <div key={i} className="text-sm text-white/80 whitespace-nowrap">
                      Row {i + 1}: {Array.from({ length: 20 }, (_, j) => `Cell ${j + 1}`).join(" | ")}
                    </div>
                  ))}
                </div>
              </HudScrollArea>
            </div>
          </div>
        </HudContainer>
      </div>
    </div>
  )
}
