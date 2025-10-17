import Link from "next/link"

import { getColors } from "@/lib/colors"
import { siteConfig } from "@/lib/config"
import { source } from "@/lib/source"
import { CommandMenu } from "@/components/command-menu"
import { GitHubLink } from "@/components/github-link"
import { Icons } from "@/components/icons"
import { MainNav } from "@/components/main-nav"
import { MobileNav } from "@/components/mobile-nav"
import { ModeSwitcher } from "@/components/mode-switcher"
import { SiteConfig } from "@/components/site-config"
// import blocks from "@/registry/__blocks__.json"
import { HudButton } from "@/registry/sauce/ui/hud-button"
import { HudSeparator } from "@/registry/sauce/ui/hud-separator"

export function SiteHeader() {
  const colors = getColors()
  const pageTree = source.pageTree

  return (
    <header className="bg-background sticky top-0 z-50 w-full">
      <div className="container-wrapper 3xl:fixed:px-0 px-6">
        <div className="3xl:fixed:container flex h-(--header-height) gap-2 **:data-[slot=separator]:!h-4 fixed z-[11] backdrop-blur-sm inset-[0rem_auto_auto_0%] justify-start overflow-visible w-full items-center px-[2rem] border-white/10">
          <div className="absolute mt-[1rem] object-contain w-screen left-0 -bottom-2 opacity-20">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 1353 24"
              className=""
              preserveAspectRatio="none"
            >
              <path
                strokeLinecap="butt"
                strokeLinejoin="miter"
                fillOpacity="0"
                strokeMiterlimit="4"
                stroke="rgb(255,255,255)"
                strokeOpacity="0.4"
                strokeWidth="1"
                d="M-676.5,-10.920000076293945 C-676.5,-10.920000076293945 -525.7479858398438,-10.920000076293945 -525.7479858398438,-10.920000076293945 C-525.7479858398438,-10.920000076293945 -503.9079895019531,10.920000076293945 -503.9079895019531,10.920000076293945 C-503.9079895019531,10.920000076293945 -61.81399917602539,10.920000076293945 -61.81399917602539,10.920000076293945 C-61.81399917602539,10.920000076293945 -39.9739990234375,-10.920000076293945 -39.9739990234375,-10.920000076293945 C-39.9739990234375,-10.920000076293945 -0.9269999861717224,-10.920000076293945 -0.9269999861717224,-10.920000076293945 C-0.9269999861717224,-10.920000076293945 0.9279999732971191,-10.920000076293945 0.9279999732971191,-10.920000076293945 C0.9279999732971191,-10.920000076293945 39.974998474121094,-10.920000076293945 39.974998474121094,-10.920000076293945 C39.974998474121094,-10.920000076293945 61.814998626708984,10.920000076293945 61.814998626708984,10.920000076293945 C61.814998626708984,10.920000076293945 503.9100036621094,10.920000076293945 503.9100036621094,10.920000076293945 C503.9100036621094,10.920000076293945 525.75,-10.920000076293945 525.75,-10.920000076293945 C525.75,-10.920000076293945 676.5,-10.920000076293945 676.5,-10.920000076293945"
                transform="translate(676.5, 11.92)"
              />
            </svg>
          </div>
          <MobileNav
            tree={pageTree}
            items={siteConfig.navItems}
            className="flex lg:hidden"
          />
          <HudButton
            asChild
            variant="ghost"
            size="icon"
            className="hidden size-8 lg:flex"
          >
            <Link href="/">
              <Icons.logo className="size-5" />
              <span className="sr-only text-[11px] font-mono uppercase tracking-[-0.03em]">{siteConfig.name}</span>
            </Link>
          </HudButton>
          <MainNav items={siteConfig.navItems} className="hidden lg:flex" />
          <div className="ml-auto flex items-center gap-2 md:flex-1 md:justify-end">
            <div className="hidden w-full flex-1 md:flex md:w-auto md:flex-none">
              <CommandMenu
                tree={pageTree}
                colors={colors}
                navItems={siteConfig.navItems}
              />
            </div>
            <HudSeparator
              orientation="vertical"
              className="ml-2 hidden lg:block"
            />
            <GitHubLink />
            <HudSeparator orientation="vertical" className="3xl:flex hidden" />
            <SiteConfig className="3xl:flex hidden" />
            <HudSeparator orientation="vertical" />
            <ModeSwitcher />
          </div>
        </div>
      </div>
    </header>
  )
}