"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { HudButton } from "@/registry/sauce/ui/hud-button"

export interface BlockCategory {
  name: string
  slug: string
  description: string
  blocks: BlockItem[]
}

export interface BlockItem {
  name: string
  slug: string
  description: string
  component: React.ComponentType
}

interface BlocksNavProps {
  categories: BlockCategory[]
  className?: string
}

export function BlocksNav({ categories, className }: BlocksNavProps) {
  const pathname = usePathname()
  const [expandedCategories, setExpandedCategories] = React.useState<string[]>(categories.map((cat) => cat.slug))

  const toggleCategory = (slug: string) => {
    setExpandedCategories((prev) => (prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]))
  }

  return (
    <nav className={cn("space-y-4 font-mono", className)}>
      <div className="border-b border-border pb-4">
        <h2 className="text-lg font-bold uppercase tracking-wider">Blocks</h2>
        <p className="text-xs text-muted-foreground mt-1">Pre-built component compositions</p>
      </div>

      <div className="space-y-6">
        {categories.map((category) => {
          const isExpanded = expandedCategories.includes(category.slug)

          return (
            <div key={category.slug} className="space-y-2">
              <button
                onClick={() => toggleCategory(category.slug)}
                className="w-full flex items-center justify-between text-sm font-bold uppercase tracking-wider hover:text-foreground transition-colors text-left"
              >
                <span>{category.name}</span>
                <span className="text-xs">{isExpanded ? "−" : "+"}</span>
              </button>

              {isExpanded && (
                <div className="space-y-1 pl-4 border-l border-border">
                  {category.blocks.map((block) => {
                    const isActive = pathname === `/blocks/${category.slug}/${block.slug}`

                    return (
                      <Link
                        key={block.slug}
                        href={`/blocks/${category.slug}/${block.slug}`}
                        className={cn(
                          "block text-xs py-2 px-3 rounded transition-colors",
                          isActive
                            ? "bg-foreground/10 text-foreground border-l-2 border-foreground"
                            : "text-muted-foreground hover:text-foreground hover:bg-foreground/5",
                        )}
                      >
                        <div className="font-medium">{block.name}</div>
                        <div className="text-[10px] opacity-70 mt-0.5">{block.description}</div>
                      </Link>
                    )
                  })}
                </div>
              )}
            </div>
          )
        })}
      </div>

      <div className="pt-4 border-t border-border">
        <Link href="/blocks">
          <HudButton variant="outline" size="sm" className="w-full">
            View All Blocks
          </HudButton>
        </Link>
      </div>
    </nav>
  )
}
