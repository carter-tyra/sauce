import { Metadata } from "next"
import Link from "next/link"

import { Announcement } from "@/components/announcement"
import { ColorsNav } from "@/components/colors-nav"
import {
  PageActions,
  PageHeader,
  PageHeaderDescription,
  PageHeaderHeading,
} from "@/components/page-header"
import { HudButton } from "@/registry/sauce/ui/hud-button"

const title = "Tailwind Colors in Every Format"
const description =
  "The complete Tailwind color palette in HEX, RGB, HSL, CSS variables, and classes. Ready to copy and paste into your project."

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

export default function ColorsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="pt-[100px]">
      <PageHeader>
        <Announcement />
        <h1 className="text-4xl md:text-[12rem] font-rubik-wet-paint uppercase leading-[1.05] tracking-[-0.03em] text-foreground-secondary dark:text-foreground">
          Colors
        </h1>
        <PageHeaderDescription className="text-xs text-foreground-secondary font-mono uppercase tracking-[-0.03em]">{description}</PageHeaderDescription>
        <PageActions>
          <HudButton asChild size="sm" className="text-foreground-secondary font-mono tracking-[-0.03em] text-[11px] bg-black/95 border border-border uppercase">
            <a href="#colors">Browse Colors</a>
          </HudButton>
          <HudButton asChild variant="ghost" size="sm" className="text-foreground-secondary font-mono tracking-[-0.03em] text-[11px] bg-accent border border-border uppercase">
            <Link href="/docs/theming">Documentation</Link>
          </HudButton>
        </PageActions>
      </PageHeader>
      <div className="hidden">
        <div className="container-wrapper">
          <div className="container flex items-center justify-between gap-8 py-4">
            <ColorsNav className="[&>a:first-child]:text-primary flex-1 overflow-hidden" />
          </div>
        </div>
      </div>
      <div className="container-wrapper">
        <div className="container py-6">
          <section id="colors" className="scroll-mt-20">
            {children}
          </section>
        </div>
      </div>
    </div>
  )
}
