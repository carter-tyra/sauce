"use client"

import { useState } from "react"
import { HudCursor } from "@/registry/sauce/ui/hud-cursor"
import { HudContainer } from "@/registry/sauce/ui/hud-container"
import { HudButton } from "@/registry/sauce/ui/hud-button"
import { HudCard } from "@/registry/sauce/ui/hud-card"
import { HudSelect } from "@/registry/sauce/ui/hud-select"
import { HudSwitch } from "@/registry/sauce/ui/hud-switch"
import { HudCodeBlock } from "@/registry/sauce/ui/hud-code-block"
import { HudSelectItem } from "@/registry/sauce/ui/hud-select"
import { HudSelectTrigger } from "@/registry/sauce/ui/hud-select"

export default function CursorPage() {
  const [enabled, setEnabled] = useState(true)
  const [variant, setVariant] = useState<"default" | "pointer" | "crosshair" | "target">("default")
  const [size, setSize] = useState<"sm" | "md" | "lg">("md")
  const [glow, setGlow] = useState(true)
  const [showClickAnimation, setShowClickAnimation] = useState(true)

  return (
    <div className="min-h-screen p-8 pt-[100px]">
      {enabled && (
        <HudCursor
          enabled={enabled}
          variant={variant}
          size={size}
          glow={glow}
          showClickAnimation={showClickAnimation}
        />
      )}

      <div className="mx-auto max-w-7xl space-y-8">
        {/* Header */}
        <HudContainer variant="default" className="p-6">
          <div className="space-y-2">
            <h1 className="font-mono text-3xl font-bold text-white">HUD CURSOR</h1>
            <p className="font-mono text-sm text-gray-400">Custom cursor component with HUD-inspired designs</p>
          </div>
        </HudContainer>

        {/* Controls */}
        <HudCard className="p-6">
          <h2 className="mb-4 font-mono text-xl font-bold text-white">Cursor Controls</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div className="space-y-2">
              <label className="font-mono text-sm text-gray-400">Enable Cursor</label>
              <HudSwitch checked={enabled} onCheckedChange={setEnabled} />
            </div>

            <div className="space-y-2">
              <label className="font-mono text-sm text-gray-400">Variant</label>
              <HudSelect
                value={variant}
                onValueChange={(value) => setVariant(value as any)}
              >
                <HudSelectItem value="default">Default</HudSelectItem>
                <HudSelectItem value="crosshair">Crosshair</HudSelectItem>
                <HudSelectItem value="target">Target</HudSelectItem>
                <HudSelectItem value="pointer">Pointer</HudSelectItem>
              </HudSelect>
            </div>

            <div className="space-y-2">
              <label className="font-mono text-sm text-gray-400">Size</label>
              <HudSelect
                value={size}
                onValueChange={(value) => setSize(value as any)}
              >
                <HudSelectItem value="sm">Small</HudSelectItem>
                <HudSelectItem value="md">Medium</HudSelectItem>
                <HudSelectItem value="lg">Large</HudSelectItem>
              </HudSelect>
            </div>

            <div className="space-y-2">
              <label className="font-mono text-sm text-gray-400">Glow Effect</label>
              <HudSwitch checked={glow} onCheckedChange={setGlow} />
            </div>

            <div className="space-y-2">
              <label className="font-mono text-sm text-gray-400">Click Animation</label>
              <HudSwitch checked={showClickAnimation} onCheckedChange={setShowClickAnimation} />
            </div>
          </div>
        </HudCard>

        {/* Interactive Demo */}
        <HudCard className="p-6">
          <h2 className="mb-4 font-mono text-xl font-bold text-white">Interactive Demo</h2>
          <p className="mb-6 font-mono text-sm text-gray-400">
            Move your cursor around and interact with the elements below to see the custom cursor in action.
          </p>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <HudButton variant="default">
              Default Button
            </HudButton>
            <HudButton variant="outline">
              Outline Button
            </HudButton>
            <HudButton variant="default">
              HUD Button
            </HudButton>
          </div>

          <div className="mt-6 space-y-4">
            <a href="#" className="block font-mono text-white underline hover:text-gray-300">
              Hover over this link
            </a>
            <p className="font-mono text-gray-400">
              Regular text - notice how the cursor changes when hovering over interactive elements
            </p>
          </div>
        </HudCard>

        {/* Installation */}
        <HudCard className="p-6">
          <h2 className="mb-4 font-mono text-xl font-bold text-white">Installation</h2>
          <div className="space-y-4">
            <div>
              <h3 className="mb-2 font-mono text-sm text-gray-400">CLI</h3>
              <HudCodeBlock
                code="npx shadcn@latest add https://sauceui.com/r/hud-cursor"
                language="bash"
                showLineNumbers={false}
              />
            </div>

            <div>
              <h3 className="mb-2 font-mono text-sm text-gray-400">Manual Installation</h3>
              <HudCodeBlock
                code={`import { HudCursor } from "@/components/sauce/hud-cursor"

export default function App() {
  return (
    <>
      <HudCursor 
        enabled={true}
        variant="crosshair"
        size="md"
        glow={true}
        showClickAnimation={true}
      />
      {/* Your app content */}
    </>
  )
}`}
                language="tsx"
              />
            </div>
          </div>
        </HudCard>

        {/* API Reference */}
        <HudCard className="p-6">
          <h2 className="mb-4 font-mono text-xl font-bold text-white">API Reference</h2>
          <div className="overflow-x-auto">
            <table className="w-full font-mono text-sm">
              <thead>
                <tr className="border-b border-white/20">
                  <th className="pb-2 text-left text-gray-400">Prop</th>
                  <th className="pb-2 text-left text-gray-400">Type</th>
                  <th className="pb-2 text-left text-gray-400">Default</th>
                  <th className="pb-2 text-left text-gray-400">Description</th>
                </tr>
              </thead>
              <tbody className="text-white">
                <tr className="border-b border-white/10">
                  <td className="py-2">enabled</td>
                  <td className="py-2 text-gray-400">boolean</td>
                  <td className="py-2 text-gray-400">true</td>
                  <td className="py-2 text-gray-400">Enable or disable the custom cursor</td>
                </tr>
                <tr className="border-b border-white/10">
                  <td className="py-2">variant</td>
                  <td className="py-2 text-gray-400">"default" | "pointer" | "crosshair" | "target"</td>
                  <td className="py-2 text-gray-400">"default"</td>
                  <td className="py-2 text-gray-400">Cursor design variant</td>
                </tr>
                <tr className="border-b border-white/10">
                  <td className="py-2">size</td>
                  <td className="py-2 text-gray-400">"sm" | "md" | "lg"</td>
                  <td className="py-2 text-gray-400">"md"</td>
                  <td className="py-2 text-gray-400">Cursor size</td>
                </tr>
                <tr className="border-b border-white/10">
                  <td className="py-2">glow</td>
                  <td className="py-2 text-gray-400">boolean</td>
                  <td className="py-2 text-gray-400">true</td>
                  <td className="py-2 text-gray-400">Enable glow effect</td>
                </tr>
                <tr className="border-b border-white/10">
                  <td className="py-2">showClickAnimation</td>
                  <td className="py-2 text-gray-400">boolean</td>
                  <td className="py-2 text-gray-400">true</td>
                  <td className="py-2 text-gray-400">Show animation on click</td>
                </tr>
                <tr className="border-b border-white/10">
                  <td className="py-2">color</td>
                  <td className="py-2 text-gray-400">string</td>
                  <td className="py-2 text-gray-400">"#ffffff"</td>
                  <td className="py-2 text-gray-400">Cursor color</td>
                </tr>
                <tr>
                  <td className="py-2">className</td>
                  <td className="py-2 text-gray-400">string</td>
                  <td className="py-2 text-gray-400">-</td>
                  <td className="py-2 text-gray-400">Additional CSS classes</td>
                </tr>
              </tbody>
            </table>
          </div>
        </HudCard>
      </div>
    </div>
  )
}
