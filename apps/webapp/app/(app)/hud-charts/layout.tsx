import { Metadata } from "next"
import Link from "next/link"

import { Announcement } from "@/components/announcement"
import { ChartsNav } from "@/components/charts-nav"
import {
  PageActions,
  PageHeader,
  PageHeaderDescription,
} from "@/components/page-header"
import { PageNav } from "@/components/page-nav"
import { ThemeSelector } from "@/components/theme-selector"
import { HudButton } from "@/registry/sauce/ui/hud-button"

const title = "Beautiful Charts & Graphs"
const description =
  "A collection of ready-to-use chart components built with Recharts. From basic charts to rich data displays, copy and paste into your apps."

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

export default function ChartsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <PageHeader>
        <Announcement />
        <h1 className="text-4xl font-mono tracking-[-0.03em] text-foreground-secondary dark:text-foreground">{title}</h1>
        <PageHeaderDescription className="text-xs text-foreground-secondary font-mono uppercase tracking-[-0.03em]">{description}</PageHeaderDescription>
        <PageActions>
          <HudButton asChild size="sm" className="text-foreground-secondary font-mono tracking-[-0.03em] text-[11px] bg-black/95 border border-border uppercase">
            <a href="#charts">Browse Charts</a>
          </HudButton>
          <HudButton asChild variant="ghost" size="sm" className="text-foreground-secondary font-mono tracking-[-0.03em] text-[11px] bg-accent border border-border uppercase">
            <Link href="/docs/components/chart">Documentation</Link>
          </HudButton>
        </PageActions>
      </PageHeader>
      <PageNav id="charts">
        <ChartsNav />
        <ThemeSelector className="mr-4 hidden md:flex" />
      </PageNav>
      <div className="container-wrapper section-soft flex-1">
        <div className="container pb-6">
          <section className="theme-container">{children}</section>
        </div>
      </div>
    </>
  )
}
