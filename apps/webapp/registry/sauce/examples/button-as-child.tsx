import Link from "next/link"

import { HudButton } from "@/registry/sauce/ui/hud-button"

export default function ButtonAsChild() {
  return (
    <HudButton asChild>
      <Link
        href="/login"
        className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
      >
        Login
      </Link>
    </HudButton>
  )
}
