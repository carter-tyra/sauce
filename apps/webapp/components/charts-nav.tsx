"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import { cn } from "@/lib/utils"
import { HudScrollArea, HudScrollBar } from "@/registry/sauce/ui/hud-scroll-area"

const links = [
  {
    name: "Area Charts",
    href: "/hud-charts/area#charts",
  },
  {
    name: "Bar Charts",
    href: "/hud-charts/bar#charts",
  },
  {
    name: "Line Charts",
    href: "/hud-charts/line#charts",
  },
  {
    name: "Pie Charts",
    href: "/hud-charts/pie#charts",
  },
  {
    name: "Radar Charts",
    href: "/hud-charts/radar#charts",
  },
  {
    name: "Radial Charts",
    href: "/hud-charts/radial#charts",
  },
  {
    name: "Tooltips",
    href: "/hud-charts/tooltip#charts",
  },
]

export function ChartsNav({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const pathname = usePathname()

  return (
    <div className="relative overflow-hidden">
      <HudScrollArea className="max-w-[600px] lg:max-w-none">
        <div className={cn("flex items-center", className)} {...props}>
          {links.map((link) => (
            <Link
              href={link.href}
              key={link.href}
              data-active={link.href.startsWith(pathname)}
              className={cn(
                "text-foreground-secondary font-mono tracking-[-0.03em] text-[11px] bg-accent border border-border uppercase hover:text-primary data-[active=true]:text-primary flex h-7 shrink-0 items-center justify-center px-4 text-center transition-colors"
              )}
            >
              {link.name}
            </Link>
          ))}
        </div>
        <HudScrollBar orientation="horizontal" className="invisible" />
      </HudScrollArea>
    </div>
  )
}