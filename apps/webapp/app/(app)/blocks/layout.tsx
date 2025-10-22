import { Metadata } from "next"
import Link from "next/link"

import { Announcement } from "@/components/announcement"
import { BlocksNav } from "@/components/blocks-nav"
import {
  PageActions,
  PageHeader,
  PageHeaderDescription,
} from "@/components/page-header"
import { PageNav } from "@/components/page-nav"
import { HudButton } from "@/registry/sauce/ui/hud-button"

const title = "Blocks"
const description =
  "Clean, modern building blocks. Copy and paste into your apps. Works with all React frameworks. Open Source. Free forever."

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

export default function BlocksLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <PageHeader>
        <Announcement />
        <h1 className="text-4xl md:text-[12rem] font-rubik-wet-paint uppercase leading-[1.05] tracking-[-0.03em] text-foreground-secondary dark:text-foreground">
          {title}
        </h1>
        <PageHeaderDescription className="text-xs text-foreground-secondary font-mono uppercase tracking-[-0.03em]">{description}</PageHeaderDescription>
        <PageActions>
          <HudButton asChild size="sm" variant="outline" className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs bg-black/95 border border-border uppercase">
            <a href="#blocks">Browse Blocks</a>
          </HudButton>
          <HudButton asChild variant="ghost" size="sm" className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs border border-border uppercase">
            <Link href="/docs/blocks">Add a block</Link>
          </HudButton>
        </PageActions>
      </PageHeader>
      <PageNav id="blocks">
        <BlocksNav />
        <HudButton
          asChild
          variant="secondary"
          size="sm"
          className="mr-7 hidden shadow-none lg:flex border border-border hover:scale-105 transition-all duration-300 hover:bg-accent text-[11px] font-mono uppercase"
        >
          <Link href="/blocks/sidebar">Browse all blocks</Link>
        </HudButton>
      </PageNav>
      <div className="container-wrapper section-soft flex-1 md:py-12">
        <div className="container">{children}</div>
      </div>
    </>
  )
}