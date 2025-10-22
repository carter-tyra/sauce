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
    title: "HudAlert HudDialog",
    href: "/docs/primitives/alert-dialog",
    description:
      "A modal dialog that interrupts the user with important content and expects a response.",
  },
  {
    title: "Hover HudCard",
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
    title: "HudTabs",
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

export default function NavigationMenuDemo() {
  return (
    <HudNavigationMenu viewport={false}>
      <HudNavigationMenuList>
        <HudNavigationMenuItem>
          <HudNavigationMenuTrigger className="font-sauce border-border">
            Home
          </HudNavigationMenuTrigger>
          <HudNavigationMenuContent>
            <ul className="grid gap-2 md:w-[400px] lg:w-[500px] lg:grid-cols-[.75fr_1fr]">
              <li className="row-span-3">
                <HudNavigationMenuLink asChild>
                  <a
                    className="from-muted/50 to-muted flex h-full w-full flex-col justify-end rounded-md bg-linear-to-b p-6 no-underline outline-hidden select-none focus:shadow-md"
                    href="/"
                  >
                    <div className="text-primary/90 mt-4 mb-2 font-mono">
                      SauceUI
                    </div>
                    <p className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                      Beautifully designed components built with Tailwind CSS.
                    </p>
                  </a>
                </HudNavigationMenuLink>
              </li>
              <ListItem
                href="/docs"
                title="Introduction"
                className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
              >
                Re-usable components built using Radix UI and Tailwind CSS.
              </ListItem>
              <ListItem
                href="/docs/installation"
                title="Installation"
                className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
              >
                How to install dependencies and structure your app.
              </ListItem>
              <ListItem
                href="/docs/primitives/typography"
                title="Typography"
                className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
              >
                Styles for headings, paragraphs, lists...etc
              </ListItem>
            </ul>
          </HudNavigationMenuContent>
        </HudNavigationMenuItem>
        <HudNavigationMenuItem>
          <HudNavigationMenuTrigger className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
            Components
          </HudNavigationMenuTrigger>
          <HudNavigationMenuContent>
            <ul className="grid w-[400px] gap-2 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
              {components.map((component) => (
                <ListItem
                  key={component.title}
                  title={component.title}
                  href={component.href}
                  className="font-sauce"
                >
                  {component.description}
                </ListItem>
              ))}
            </ul>
          </HudNavigationMenuContent>
        </HudNavigationMenuItem>
        <HudNavigationMenuItem>
          <HudNavigationMenuLink
            asChild
            className={hudNavigationMenuTriggerStyle()}
          >
            <Link
              href="/docs"
              className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
            >
              Docs
            </Link>
          </HudNavigationMenuLink>
        </HudNavigationMenuItem>
        <HudNavigationMenuItem>
          <HudNavigationMenuTrigger className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
            List
          </HudNavigationMenuTrigger>
          <HudNavigationMenuContent>
            <ul className="grid w-[300px] gap-4">
              <li>
                <HudNavigationMenuLink asChild>
                  <Link href="#">
                    <div className="text-primary/70 font-mono text-sm tracking-[-0.03em]">
                      Components
                    </div>
                    <div className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                      Browse all components in the library.
                    </div>
                  </Link>
                </HudNavigationMenuLink>
                <HudNavigationMenuLink asChild>
                  <Link href="#">
                    <div className="text-primary/70 font-mono text-sm tracking-[-0.03em]">
                      Documentation
                    </div>
                    <div className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                      Learn how to use the library.
                    </div>
                  </Link>
                </HudNavigationMenuLink>
                <HudNavigationMenuLink asChild>
                  <Link href="#">
                    <div className="text-primary/70 font-mono text-sm tracking-[-0.03em]">
                      Blog
                    </div>
                    <div className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                      Read our latest blog posts.
                    </div>
                  </Link>
                </HudNavigationMenuLink>
              </li>
            </ul>
          </HudNavigationMenuContent>
        </HudNavigationMenuItem>
        <HudNavigationMenuItem>
          <HudNavigationMenuTrigger className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
            Simple
          </HudNavigationMenuTrigger>
          <HudNavigationMenuContent>
            <ul className="grid w-[200px] gap-4">
              <li>
                <HudNavigationMenuLink asChild>
                  <Link
                    href="#"
                    className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
                  >
                    Components
                  </Link>
                </HudNavigationMenuLink>
                <HudNavigationMenuLink asChild>
                  <Link
                    href="#"
                    className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
                  >
                    Documentation
                  </Link>
                </HudNavigationMenuLink>
                <HudNavigationMenuLink asChild>
                  <Link
                    href="#"
                    className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
                  >
                    Blocks
                  </Link>
                </HudNavigationMenuLink>
              </li>
            </ul>
          </HudNavigationMenuContent>
        </HudNavigationMenuItem>
        <HudNavigationMenuItem>
          <HudNavigationMenuTrigger className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
            With Icon
          </HudNavigationMenuTrigger>
          <HudNavigationMenuContent>
            <ul className="grid w-[200px] gap-4">
              <li>
                <HudNavigationMenuLink asChild>
                  <Link
                    href="#"
                    className="text-foreground-secondary flex-row items-center gap-2 font-mono text-xs tracking-[-0.03em]"
                  >
                    <CircleHelpIcon />
                    Backlog
                  </Link>
                </HudNavigationMenuLink>
                <HudNavigationMenuLink asChild>
                  <Link
                    href="#"
                    className="text-foreground-secondary flex-row items-center gap-2 font-mono text-xs tracking-[-0.03em]"
                  >
                    <CircleIcon />
                    To Do
                  </Link>
                </HudNavigationMenuLink>
                <HudNavigationMenuLink asChild>
                  <Link
                    href="#"
                    className="text-foreground-secondary flex-row items-center gap-2 font-mono text-xs tracking-[-0.03em]"
                  >
                    <CircleCheckIcon />
                    Done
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
          <div className="text-primary/90 leading-none">{title}</div>
          <p className="line-clamp-2 leading-snug">{children}</p>
        </Link>
      </HudNavigationMenuLink>
    </li>
  )
}
