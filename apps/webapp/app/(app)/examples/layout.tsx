import { Metadata } from "next"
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

export const dynamic = "force-static"
export const revalidate = false

const title = "Examples"
const description = "Check out some examples app built using the components."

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

export default function ExamplesLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <PageHeader>
        <Announcement />
        <PageHeaderHeading>Build your Component Library</PageHeaderHeading>
        <PageHeaderDescription className="text-[10px] font-mono tracking-[-0.03em] text-foreground-secondary uppercase">
          A set of beautifully-designed, accessible components and a code
          distribution platform. Works with your favorite frameworks. Open
          Source. Open Code.
        </PageHeaderDescription>
        <PageActions>
          <HudButton asChild size="sm" className="text-[11px] font-mono uppercase bg-black/95 hover:scale-105 transition-all duration-300 border border-border hover:bg-accent">
            <Link href="/docs">Get Started</Link>
          </HudButton>
          <HudButton asChild size="sm" variant="ghost" className="text-[11px] font-mono uppercase border border-border hover:scale-105 transition-all duration-300">
            <Link href="/blocks">Browse Blocks</Link>
          </HudButton>
        </PageActions>
      </PageHeader>
      <PageNav id="examples">
        <ExamplesNav className="[&>a:first-child]:text-primary flex-1 overflow-hidden text-[11px] font-mono uppercase tracking-[-0.03em]" />
        <ThemeSelector className="mr-4 hidden md:block text-[11px] font-mono uppercase tracking-[-0.03em]" />
      </PageNav>
      <div className="container-wrapper section-soft flex flex-1 flex-col pb-6">
        <div className="theme-container container flex flex-1 scroll-mt-20 flex-col">
          <div className="bg-background flex flex-col overflow-hidden border bg-clip-padding md:flex-1">
            {children}
          </div>
        </div>
      </div>
    </>
  )
}
