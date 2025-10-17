import { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"

import { Announcement } from "@/components/announcement"
import { ExamplesNav } from "@/components/examples-nav"
import {
  PageActions,
  PageHeader,
  PageHeaderDescription,
  PageHeaderHeading,
} from "@/components/page-header"
import { PageNav } from "@/components/page-nav"
import { ThemeSelector } from "@/components/theme-selector"
import { HudButton } from "@/registry/sauce/ui/hud-button"

import { RootComponents } from "./components"

const title = "The Foundation for your Design System"
const description =
  "A set of beautifully designed components that you can customize, extend, and build on. Start here then make it your own. Open Source. Open Code."

export const dynamic = "force-static"
export const revalidate = false

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    images: [
      {
        url: `/og?title=${encodeURIComponent(
          title
        )}&description=${encodeURIComponent(description)}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: [
      {
        url: `/og?title=${encodeURIComponent(
          title
        )}&description=${encodeURIComponent(description)}`,
      },
    ],
  },
}

export default function IndexPage() {
  return (
    <div className="flex flex-1 flex-col">
      <div className="pointer-events-none absolute inset-0 z-[1000]" aria-hidden>
        <div className="fixed inset-0 px-1 py-7 z-[1000] top-3">
          <img
            src="/svg-patterns/frame.svg"
            alt=""
            className="fixed h-screen w-screen object-cover z-[1002]"
          />
        </div>
        {/* <div className="fixed inset-0 opacity-5">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(transparent 95%, rgba(255,255,255,0.08) 95%), linear-gradient(90deg, transparent 95%, rgba(255,255,255,0.08) 95%)",
              backgroundSize: "60px 60px",
            }}
          />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.08),transparent_55%)]" />
        </div> */}
      </div>
      <PageHeader>
        <Announcement />
        <h1 className="text-4xl md:text-[12rem] font-rubik-wet-paint uppercase leading-[1.05] tracking-[-0.03em]">
          SauceUI
        </h1>
        <PageHeaderDescription className="text-xs text-foreground-secondary font-mono uppercase tracking-[-0.03em]">{description}</PageHeaderDescription>
        <PageActions>
          <HudButton asChild size="sm" className="font-mono uppercase tracking-[-0.03em] text-xs text-foreground-secondary bg-black/95 border border-border">
            <Link href="/docs/installation">Get Started</Link>
          </HudButton>
          <HudButton asChild size="sm" variant="ghost">
            <Link href="/docs/components" className="font-mono tracking-[-0.03em] text-xs text-foreground-secondary border border-border">View Components</Link>
          </HudButton>
        </PageActions>
      </PageHeader>
      <PageNav className="hidden md:flex">
        <ExamplesNav className="[&>a:first-child]:text-primary flex-1 overflow-hidden" />
        <ThemeSelector className="mr-4 hidden md:flex" />
      </PageNav>
      <div className="container-wrapper section-soft flex-1 pb-6">
        <div className="container overflow-hidden">
          <section className="border-border/50 -mx-4 w-[160vw] overflow-hidden border md:hidden md:w-[150vw]">
            <Image
              src="/r/styles/sauce/dashboard-01-light.png"
              width={1400}
              height={875}
              alt="Dashboard"
              className="block dark:hidden"
              priority
            />
            <Image
              src="/r/styles/sauce/dashboard-01-dark.png"
              width={1400}
              height={875}
              alt="Dashboard"
              className="hidden dark:block"
              priority
            />
          </section>
          <section className="theme-container hidden md:block">
            <RootComponents />
          </section>
        </div>
      </div>
    </div>
  )
}