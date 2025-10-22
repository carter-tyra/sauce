"use client"

import type { ComponentProps } from "react"
import { BookIcon, ChevronDownIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import {
  HudCollapsible,
  HudCollapsibleContent,
  HudCollapsibleTrigger,
} from "@/registry/sauce/ui/hud-collapsible"

export type SourcesProps = ComponentProps<"div">

export const Sources = ({ className, ...props }: SourcesProps) => (
  <HudCollapsible
    className={cn("not-prose text-primary mb-4 text-xs", className)}
    {...props}
  />
)

export type SourcesTriggerProps = ComponentProps<
  typeof HudCollapsibleTrigger
> & {
  count: number
}

export const SourcesTrigger = ({
  className,
  count,
  children,
  ...props
}: SourcesTriggerProps) => (
  <HudCollapsibleTrigger
    className={cn("flex items-center gap-2 font-mono text-xs tracking-[-0.03em] text-primary/80 border border-border p-2 hover:text-foreground", className)}
    {...props}
  >
    {children ?? (
      <>
        <p className="font-mono text-xs tracking-[-0.03em] text-foreground-secondary">Used {count} sources</p>
        <ChevronDownIcon className="size-4 text-primary/80 transition-transform hover:text-foreground" />
      </>
    )}
  </HudCollapsibleTrigger>
)

export type SourcesContentProps = ComponentProps<typeof HudCollapsibleContent>

export const SourcesContent = ({
  className,
  ...props
}: SourcesContentProps) => (
  <HudCollapsibleContent
    className={cn(
      "mt-3 flex w-fit flex-col gap-2",
      "data-[state=closed]:fade-out-0 data-[state=closed]:slide-out-to-top-2 data-[state=open]:slide-in-from-top-2 data-[state=closed]:animate-out data-[state=open]:animate-in outline-none font-mono text-xs tracking-[-0.03em] text-foreground-secondary",
      className
    )}
    {...props}
  />
)

export type SourceProps = ComponentProps<"a">

export const Source = ({ href, title, children, ...props }: SourceProps) => (
  <a
    className="flex items-center gap-2 font-mono text-xs tracking-[-0.03em] text-foreground-secondary"
    href={href}
    rel="noreferrer"
    target="_blank"
    {...props}
  >
    {children ?? (
      <>
        <BookIcon className="size-4" />
        <span className="block font-medium">{title}</span>
      </>
    )}
  </a>
)
