"use client"

import * as React from "react"
import Link from "next/link"
import { CircleCheckIcon, CircleHelpIcon, CircleIcon } from "lucide-react"

import {
  HudNavigationMenu,
  HudNavigationMenuContent,
  HudNavigationMenuItem,
  HudNavigationMenuLink,
  HudNavigationMenuList,
  HudNavigationMenuTrigger,
  hudNavigationMenuTriggerStyle,
} from "@/registry/sauce/ui/hud-navigation-menu"

const components: { title: string; href: string; description: string }[] = [
  {
    title: "Alert Dialog",
    href: "/docs/primitives/alert-dialog",
    description:
      "A modal dialog that interrupts the user with important content and expects a response.",
  },
  {
    title: "Hover Card",
    href: "/docs/primitives/hover-card",
    description:
      "For sighted users to preview content available behind a link.",
  },
  {
    title: "Progress",
    href: "/docs/primitives/progress",
    description:
      "Displays an indicator showing the completion progress of a task, typically displayed as a progress bar.",
  },
  {
    title: "Scroll-area",
    href: "/docs/primitives/scroll-area",
    description: "Visually or semantically separates content.",
  },
  {
    title: "Tabs",
    href: "/docs/primitives/tabs",
    description:
      "A set of layered sections of content—known as tab panels—that are displayed one at a time.",
  },
  {
    title: "Tooltip",
    href: "/docs/primitives/tooltip",
    description:
      "A popup that displays information related to an element when the element receives keyboard focus or the mouse hovers over it.",
  },
]

export function HudNavigationMenuDemo() {
  return (
    <HudNavigationMenu viewport={false}>
      <HudNavigationMenuList>
        <HudNavigationMenuItem>
          <HudNavigationMenuTrigger className="text-sm font-mono uppercase tracking-wider">Home</HudNavigationMenuTrigger>
          <HudNavigationMenuContent>
            <ul className="grid gap-2 md:w-[400px] lg:w-[500px] lg:grid-cols-[.75fr_1fr]">
              <li className="row-span-3">
                <HudNavigationMenuLink asChild>
                  <a
                    className="from-muted/50 to-muted flex h-full w-full flex-col justify-end  bg-linear-to-b p-6 no-underline outline-hidden select-none focus:shadow-md"
                  >
                    <div className="mt-4 mb-2 text-lg font-mono uppercase tracking-wider">
                      shadcn/ui
                    </div>
                    <p className="text-muted-foreground text-sm leading-tight">
                      Beautifully designed components built with Tailwind CSS.
                    </p>
                  </a>
                </HudNavigationMenuLink>
              </li>
              <HudNavigationMenuItem title="Introduction">
                Re-usable components built using Radix UI and Tailwind CSS.
              </HudNavigationMenuItem>
              <HudNavigationMenuItem title="Installation">
                How to install dependencies and structure your app.
              </HudNavigationMenuItem>
              <HudNavigationMenuItem title="Typography">
                Styles for headings, paragraphs, lists...etc
              </HudNavigationMenuItem>
            </ul>
          </HudNavigationMenuContent>
        </HudNavigationMenuItem>
        <HudNavigationMenuItem>
          <HudNavigationMenuTrigger className="text-xs font-mono uppercase tracking-wider">Components</HudNavigationMenuTrigger>
          <HudNavigationMenuContent>
            <ul className="grid w-[400px] gap-2 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
              {components.map((component) => (
                <HudNavigationMenuItem
                  key={component.title}
                  title={component.title}
                >
                  {component.description}
                </HudNavigationMenuItem>
              ))}
            </ul>
          </HudNavigationMenuContent>
        </HudNavigationMenuItem>
        <HudNavigationMenuItem>
          <HudNavigationMenuLink asChild className={hudNavigationMenuTriggerStyle()}>
            <Link href="/docs" className="text-xs font-mono uppercase tracking-[-0.03em]">Docs</Link>
          </HudNavigationMenuLink>
        </HudNavigationMenuItem>
        <HudNavigationMenuItem>
          <HudNavigationMenuTrigger className="text-xs font-mono uppercase tracking-[-0.03em]">List</HudNavigationMenuTrigger>
          <HudNavigationMenuContent>
            <ul className="grid w-[300px] gap-4">
              <li>
                <HudNavigationMenuLink asChild>
                  <Link href="#" className="text-xs font-mono uppercase tracking-wider">
                    <div className="font-mono uppercase tracking-wider">Components</div>
                    <div className="text-foreground-secondary text-[10px]">
                      Browse all components in the library.
                    </div>
                  </Link>
                </HudNavigationMenuLink>
                <HudNavigationMenuLink asChild>
                  <Link href="#" className="text-xs font-mono uppercase tracking-wider">
                    <div className="font-mono uppercase tracking-wider">Documentation</div>
                    <div className="text-foreground-secondary text-[10px]">
                      Learn how to use the library.
                    </div>
                  </Link>
                </HudNavigationMenuLink>
                <HudNavigationMenuLink asChild>
                  <Link href="#" className="text-xs font-mono uppercase tracking-wider">
                    <div className="font-mono uppercase tracking-wider">Blog</div>
                    <div className="text-foreground-secondary text-[10px]">
                      Read our latest blog posts.
                    </div>
                  </Link>
                </HudNavigationMenuLink>
              </li>
            </ul>
          </HudNavigationMenuContent>
        </HudNavigationMenuItem>
        <HudNavigationMenuItem>
          <HudNavigationMenuTrigger className="text-xs font-mono uppercase tracking-wider">Simple</HudNavigationMenuTrigger>
          <HudNavigationMenuContent>
            <ul className="grid w-[200px] gap-4">
              <li>
                <HudNavigationMenuLink asChild>
                  <Link href="#" className="text-xs font-mono uppercase tracking-wider">Components</Link>
                </HudNavigationMenuLink>
                <HudNavigationMenuLink asChild>
                  <Link href="#" className="text-xs font-mono uppercase tracking-wider">Documentation</Link>
                </HudNavigationMenuLink>
                <HudNavigationMenuLink asChild>
                  <Link href="#" className="text-xs font-mono uppercase tracking-wider">Blocks</Link>
                </HudNavigationMenuLink>
              </li>
            </ul>
          </HudNavigationMenuContent>
        </HudNavigationMenuItem>
        <HudNavigationMenuItem>
          <HudNavigationMenuTrigger className="text-xs font-mono uppercase tracking-wider">With Icon</HudNavigationMenuTrigger>
          <HudNavigationMenuContent>
            <ul className="grid w-[200px] gap-4">
              <li>
                <HudNavigationMenuLink asChild>
                  <Link href="#" className="flex-row items-center gap-2 text-xs font-mono uppercase tracking-wider">
                    <CircleHelpIcon />
                    <span className="text-sm font-mono uppercase tracking-wider">Backlog</span>
                  </Link>
                </HudNavigationMenuLink>
                <HudNavigationMenuLink asChild>
                    <Link href="#" className="flex-row items-center gap-2 text-xs font-mono uppercase tracking-wider">
                    <CircleIcon />
                    <span className="text-sm font-mono uppercase tracking-wider">To Do</span>
                  </Link>
                </HudNavigationMenuLink>
                <HudNavigationMenuLink asChild>
                  <Link href="#" className="flex-row items-center gap-2 text-xs font-mono uppercase tracking-wider">
                    <CircleCheckIcon />
                    <span className="text-sm font-mono uppercase tracking-wider">Done</span>
                  </Link>
                </HudNavigationMenuLink>
              </li>
            </ul>
          </HudNavigationMenuContent>
        </HudNavigationMenuItem>
      </HudNavigationMenuList>
    </HudNavigationMenu>
  )
}

function ListItem({
  title,
  children,
  href,
  ...props
}: React.ComponentPropsWithoutRef<"li"> & { href: string }) {
  return (
    <li {...props}>
      <HudNavigationMenuLink asChild>
        <Link href={href}>
          <div className="text-xs leading-none font-mono uppercase tracking-wider">{title}</div>
          <p className="text-foreground-secondary text-[10px] line-clamp-2 text-sm leading-snug">
            {children}
          </p>
        </Link>
      </HudNavigationMenuLink>
    </li>
  )
}
