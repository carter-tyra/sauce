import Link from "next/link"

import { BlockDisplay } from "@/components/block-display"
import { HudButton } from "@/registry/sauce/ui/hud-button"

export const dynamic = "force-static"
export const revalidate = false

const FEATURED_BLOCKS = [
  "dashboard-01",
  "sidebar-07",
  "sidebar-03",
  "login-03",
  "login-04",
]

export default async function BlocksPage() {
  return (
    <div className="flex flex-col gap-12 md:gap-24">
      {FEATURED_BLOCKS.map((name) => (
        <BlockDisplay name={name} key={name} />
      ))}
      <div className="container-wrapper">
        <div className="container flex justify-center py-6">
          <HudButton asChild variant="outline" className="text-[11px] font-mono uppercase tracking-[-0.03em] text-foreground-secondary border border-border">
            <Link href="/blocks/sidebar">Browse more blocks</Link>
          </HudButton>
        </div>
      </div>
    </div>
  )
}