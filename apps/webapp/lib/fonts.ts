import {
    Geist_Mono as FontMono,
    Geist as FontSans,
    Inter,
    Rubik_80s_Fade,
  } from "next/font/google"
  
import { cn } from "@/lib/utils"
import localFont from "next/font/local"
  
  const fontSans = FontSans({
    subsets: ["latin"],
    variable: "--font-sans",
  })

  const brut = localFont({
    src: "../public/fonts/Brut_Grotesque_WEB-Black.woff2",
    variable: "--font-brut",
  })

  const brutBold = localFont({
    src: "../public/fonts/Brut_Grotesque_WEB-Bold.woff2",
    variable: "--font-brut-bold",
  })
  
  
  const mono = localFont({
    src: "../public/fonts/HMAlphaMono-Medium.otf",
    variable: "--font-mono",
  })

  const rubikWetPaint = Rubik_80s_Fade({
    subsets: ["latin"],
    weight: "400",
    variable: "--font-rubik-wet-paint",
  })
  
  const fontInter = Inter({
    subsets: ["latin"],
    variable: "--font-inter",
  })
  
  export const fontVariables = cn(
    fontSans.variable,
    mono.variable,
    brut.variable,
    brutBold.variable,
    fontInter.variable,
    rubikWetPaint.variable
  )