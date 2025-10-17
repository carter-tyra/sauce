import type React from "react"
import type { Metadata } from "next"
import { Geist, Iceland, Rubik_80s_Fade } from "next/font/google"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import Link from "next/link"
import { HudButton } from "@/registry/sauce/ui/hud-button"
import { Suspense } from "react"
import localFont from "next/font/local"
import { HudCursor } from "@/registry/sauce/ui/hud-cursor"
import GridOverlay from "@/components/grid-overlay"
import Image from "next/image"
import { ActiveThemeProvider } from "@/components/active-theme"
import { ThemeProvider } from "@/components/theme-provider"


const brut = localFont({
  src: "../public/fonts/Brut_Grotesque_WEB-Black.woff2",
  variable: "--font-brut",
})

const rubikWetPaint = Rubik_80s_Fade({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-rubik-wet-paint",
})

const brutBold = localFont({
  src: "../public/fonts/Brut_Grotesque_WEB-Bold.woff2",
  variable: "--font-brut-bold",
})

const mono = localFont({
  src: "../public/fonts/HMAlphaMono-Medium.otf",
  variable: "--font-mono",
})

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-sans",
})

const iceland = Iceland({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-iceland",
})

export const metadata: Metadata = {
  title: "SauceUI - HUD Component Registry",
  description: "Monochromatic HUD-inspired component registry for React 19, Tailwind v4, and Next.js 15",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${brut.variable} ${brutBold.variable} ${mono.variable} ${iceland.variable} ${rubikWetPaint.variable} h-full w-full px-[2rem] bg-background/95`}>
        <ThemeProvider>
          <ActiveThemeProvider initialTheme="default">
            <Suspense fallback={<div>Loading...</div>}>
              {/* <GridOverlay /> */}
              {/* Navigation bar */}
              <nav className="flex fixed z-[11] h-[4rem] backdrop-blur-sm inset-[0rem_auto_auto_0%] justify-start overflow-visible w-full items-center px-[2rem] border-white/10">

                {/* <nav className="flex fixed z-[999] backdrop-blur-sm h-[4rem] inset-[1.15rem_auto_auto_0%] justify-start overflow-visible w-full items-center px-[2rem]"> */}
                {/* Navigation content */}
                <Link href="/" className="flex items-center">
                  <Image src="/sauce.png" alt="SauceUI" width={32} height={32} className="text-white/20 w-[1.5rem] inline-block max-w-[100%]" />
                </Link>
                <div className="flex items-start justify-center z-[1] relative overflow-hidden px-[1rem] flex-1">
                  { /* bottom HUD border */}
                  <div className="absolute mt-[1rem] object-contain w-[97%] bottom-0 opacity-20">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 1353 24"
                      className=""
                      preserveAspectRatio="none"
                    >
                      <path
                        strokeLinecap="butt"
                        strokeLinejoin="miter"
                        fillOpacity="0"
                        strokeMiterlimit="4"
                        stroke="rgb(255,255,255)"
                        strokeOpacity="0.4"
                        strokeWidth="1"
                        d="M-676.5,-10.920000076293945 C-676.5,-10.920000076293945 -525.7479858398438,-10.920000076293945 -525.7479858398438,-10.920000076293945 C-525.7479858398438,-10.920000076293945 -503.9079895019531,10.920000076293945 -503.9079895019531,10.920000076293945 C-503.9079895019531,10.920000076293945 -61.81399917602539,10.920000076293945 -61.81399917602539,10.920000076293945 C-61.81399917602539,10.920000076293945 -39.9739990234375,-10.920000076293945 -39.9739990234375,-10.920000076293945 C-39.9739990234375,-10.920000076293945 -0.9269999861717224,-10.920000076293945 -0.9269999861717224,-10.920000076293945 C-0.9269999861717224,-10.920000076293945 0.9279999732971191,-10.920000076293945 0.9279999732971191,-10.920000076293945 C0.9279999732971191,-10.920000076293945 39.974998474121094,-10.920000076293945 39.974998474121094,-10.920000076293945 C39.974998474121094,-10.920000076293945 61.814998626708984,10.920000076293945 61.814998626708984,10.920000076293945 C61.814998626708984,10.920000076293945 503.9100036621094,10.920000076293945 503.9100036621094,10.920000076293945 C503.9100036621094,10.920000076293945 525.75,-10.920000076293945 525.75,-10.920000076293945 C525.75,-10.920000076293945 676.5,-10.920000076293945 676.5,-10.920000076293945"
                        transform="translate(676.5, 11.92)"
                      />
                    </svg>
                  </div>

                  {/* Center: Main Navigation */}
                  <div className="w-full justify-center flex items-center relative overflow-visible mb-[.4rem] h-[2rem]">
                    <div className="pl-[6vw] flex flex-1 gap-[2vw] items-center justify-center">
                      <Link
                        href="/docs"
                        className="justify-center items-center min-h-[2.4rem] px-[2rem] flex overflow-hidden relative py-[0.9rem] pr-[1rem] pl-[1rem] text-[0.7rem] text-white opacity-60 hover:text-white uppercase tracking-[-0.03em] transition-colors"
                      >
                        Documentation
                      </Link>
                      <span className="bg-[#fff6] w-[1px] h-[.4rem]" />
                      <Link
                        href="/registry"
                        className="justify-center items-center min-h-[2.4rem] px-[2rem] flex overflow-hidden relative py-[0.9rem] pr-[1rem] pl-[1rem] text-[0.7rem] text-white opacity-60 hover:text-white uppercase tracking-[-0.03em] transition-colors"
                      >
                        Components
                      </Link>
                    </div>
                    {/* <span className="text-white/20 mx-2">|</span>
                 
                  <span className="text-white/20 mx-2">|</span> */}
                    <div className="pr-[6vw] flex flex-1 gap-[2vw] items-center justify-center">

                      <Link
                        href="/blocks"
                        className="justify-center items-center min-h-[2.4rem] px-[2rem] flex overflow-hidden relative py-[0.9rem] pr-[1rem] pl-[1rem] text-[0.7rem] text-white opacity-60 hover:text-white uppercase tracking-[-0.03em] transition-colors"
                      >
                        Templates
                      </Link>
                      <span className="bg-[#fff6] w-[1px] h-[.4rem]" />
                      <Link
                        href="/"
                        className="justify-center items-center min-h-[2.4rem] px-[2rem] flex overflow-hidden relative py-[0.9rem] pr-[1rem] pl-[1rem] text-[0.7rem] text-white opacity-60 hover:text-white uppercase tracking-[-0.03em] transition-colors"
                      >
                        Examples
                      </Link>

                    </div>
                  </div>

                </div>
                {/* Right: CTA Button with chamfered corner */}
                <Link href="/registry">
                  <HudButton
                    variant="outline"
                    className="relative px-8 py-2 bg-accent border border-white/30 uppercase tracking-[-0.03em] text-[10px] hover:bg-white/5 hover:border-white/50 transition-all w-[9.8rem]"
                    chamfer="top-right"
                    size="sm"
                  >
                    All Assets
                  </HudButton>
                </Link>
              </nav>
              <div className="relative pt-[30px]">

                {/* <div className="relative pt-[80px]"> */}
                <div className="relative">{children}</div>
              </div>
            </Suspense>
            <Analytics />
            <HudCursor />
          </ActiveThemeProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
