"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

interface HudVignetteShaderProps extends React.ComponentProps<"div"> {
  /**
   * Strength of the vignette effect
   * @default 0.8
   */
  darkness?: number
  /**
   * Vignette offset from center
   * @default 0.5
   */
  offset?: number
  /**
   * Intensity of the vignette (0-1)
   * @default 0.6
   */
  intensity?: number
  /**
   * Children to render with vignette overlay
   */
  children?: React.ReactNode
}

const HudVignetteShader = React.forwardRef<
  HTMLDivElement,
  HudVignetteShaderProps
>(
  (
    {
      className,
      darkness = 0.8,
      offset = 0.5,
      intensity = 0.6,
      children,
      ...props
    },
    ref
  ) => {
    const vignetteStyle = {
      "--vignette-darkness": darkness,
      "--vignette-offset": offset,
      "--vignette-intensity": intensity,
    } as React.CSSProperties

    return (
      <div
        ref={ref}
        data-slot="vignette-shader"
        className={cn(
          "relative overflow-hidden",
          "after:pointer-events-none after:absolute after:inset-0",
          "after:[background:radial-gradient(circle,transparent_var(--vignette-offset),rgba(0,0,0,var(--vignette-intensity))_calc(var(--vignette-offset)+var(--vignette-darkness)))]",
          className
        )}
        style={vignetteStyle}
        {...props}
      >
        {children}
      </div>
    )
  }
)

HudVignetteShader.displayName = "HudVignetteShader"

// Export the raw shader for Three.js/WebGL usage
const hudVignetteShaderRaw = {
  uniforms: {
    tDiffuse: { value: null },
    darkness: { value: 1.0 },
    offset: { value: 1.0 },
  },
  vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position, 1.0);
      }
    `,
  fragmentShader: /* glsl */ `
      uniform sampler2D tDiffuse;
      uniform float darkness;
      uniform float offset;
      varying vec2 vUv;
      
      void main() {
        vec4 texel = texture2D(tDiffuse, vUv);
        
        // Calculate distance from center
        vec2 uv = (vUv - 0.5) * 2.0;
        float dist = dot(uv, uv);
        
        // Create vignette effect
        float vignette = 1.0 - smoothstep(offset, offset + darkness, dist);
        
        gl_FragColor = vec4(texel.rgb * vignette, texel.a);
      }
    `,
}

export { HudVignetteShader, hudVignetteShaderRaw }
