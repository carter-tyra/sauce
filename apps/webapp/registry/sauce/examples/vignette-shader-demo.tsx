"use client"

import { HudVignetteShader } from "@/registry/sauce/ui/hud-vignette-shader"

export default function VignetteShaderDemo() {
  return (
    <div className="flex flex-col gap-4">
      <HudVignetteShader className="border-border h-[300px] w-full rounded-lg border">
        <div className="from-foreground/10 to-foreground/5 flex h-full items-center justify-center bg-gradient-to-br">
          <div className="text-center">
            <h3 className="font-mono text-2xl font-bold">Vignette Effect</h3>
            <p className="text-foreground-secondary font-mono text-sm">
              Default settings
            </p>
          </div>
        </div>
      </HudVignetteShader>

      <HudVignetteShader
        darkness={1.2}
        offset={0.3}
        intensity={0.8}
        className="border-border h-[300px] w-full rounded-lg border"
      >
        <div className="from-foreground/10 to-foreground/5 flex h-full items-center justify-center bg-gradient-to-br">
          <div className="text-center">
            <h3 className="font-mono text-2xl font-bold">Strong Vignette</h3>
            <p className="text-foreground-secondary font-mono text-sm">
              Increased darkness and intensity
            </p>
          </div>
        </div>
      </HudVignetteShader>

      <HudVignetteShader
        darkness={0.4}
        offset={0.7}
        intensity={0.3}
        className="border-border h-[300px] w-full rounded-lg border"
      >
        <div className="from-foreground/10 to-foreground/5 flex h-full items-center justify-center bg-gradient-to-br">
          <div className="text-center">
            <h3 className="font-mono text-2xl font-bold">Subtle Vignette</h3>
            <p className="text-foreground-secondary font-mono text-sm">
              Reduced darkness and intensity
            </p>
          </div>
        </div>
      </HudVignetteShader>
    </div>
  )
}
