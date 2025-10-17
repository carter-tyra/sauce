"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import { HudScrollArea, HudScrollBar } from "@/registry/sauce/ui/hud-scroll-area"
import { registryCategories } from "@/registry/registry-categories"
import { cn } from "@/lib/utils"

export function BlocksNav() {
  const pathname = usePathname()

  return (
    <div className="relative overflow-hidden">
      <HudScrollArea className="max-w-none">
        <div className="flex items-center">
          <BlocksNavLink
            category={{ name: "Featured", slug: "", hidden: false }}
            isActive={pathname === "/blocks"}
            className="text-[12px] font-mono uppercase tracking-[-0.03em] text-foreground-secondary"
          />
          {registryCategories.map((category) => (
            <BlocksNavLink
              key={category.slug}
              category={category}
              isActive={pathname === `/blocks/${category.slug}`}
              className="text-[12px] font-mono uppercase tracking-[-0.03em] text-foreground-secondary"
            />
          ))}
        </div>
        <HudScrollBar orientation="horizontal" className="invisible" />
      </HudScrollArea>
    </div>
  )
}

function BlocksNavLink({
  category,
  isActive,
  className,
}: {
  category: (typeof registryCategories)[number]
  isActive: boolean
  className?: string
}) {
  if (category.hidden) {
    return null
  }

  return (
    <Link
      href={`/blocks/${category.slug}`}
      key={category.slug}
      className={cn("text-foreground-secondary font-mono hover:text-primary data-[active=true]:text-primary flex h-7 items-center justify-center px-4 text-center text-base font-medium transition-colors", className)}
      data-active={isActive}
    >
      {category.name}
    </Link>
  )
}