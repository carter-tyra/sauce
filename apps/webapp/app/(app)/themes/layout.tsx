import { Metadata } from "next"
import Link from "next/link"

import { Announcement } from "@/components/announcement"
import {
  PageActions,
  PageHeader,
  PageHeaderDescription,
  PageHeaderHeading,
} from "@/components/page-header"
import { HudButton } from "@/registry/sauce/ui/hud-button"

const title = "Pick a Color. Make it yours."
const description =
  "Try our hand-picked themes. Copy and paste them into your project. New theme editor coming soon."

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

export default function ThemesLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div>
      <PageHeader>
        <Announcement />
        <PageHeaderHeading className="font-brut-bold tracking-[-0.03em]">{title}</PageHeaderHeading>
        <PageHeaderDescription className="text-[11px] font-mono uppercase tracking-[-0.03em]">{description}</PageHeaderDescription>
        <PageActions>
          <HudButton asChild size="sm" className="text-[11px] font-mono uppercase tracking-[-0.03em] border border-border bg-black/95 hover:scale-105 hover:bg-accent transition-all duration-300">
            <a href="#themes">Browse Themes</a>
          </HudButton>
          <HudButton asChild variant="ghost" size="sm" className="text-[11px] font-mono uppercase tracking-[-0.03em] border border-border hover:scale-105 transition-all duration-300">
            <Link href="/docs/theming">Documentation</Link>
          </HudButton>
        </PageActions>
      </PageHeader>
      {children}
    </div>
  )
}