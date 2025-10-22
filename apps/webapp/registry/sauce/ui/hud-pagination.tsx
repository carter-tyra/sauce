"use client"

import * as React from "react"
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  MoreHorizontalIcon,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { HudButton, hudButtonVariants } from "@/registry/sauce/ui/hud-button"

function HudPagination({ className, ...props }: React.ComponentProps<"nav">) {
  return (
    <nav
      role="navigation"
      aria-label="pagination"
      data-slot="pagination"
      className={cn("mx-auto flex w-full justify-center", className)}
      {...props}
    />
  )
}

function HudPaginationContent({
  className,
  ...props
}: React.ComponentProps<"ul">) {
  return (
    <ul
      data-slot="pagination-content"
      className={cn("flex flex-row items-center gap-1", className)}
      {...props}
    />
  )
}

function HudPaginationItem({ ...props }: React.ComponentProps<"li">) {
  return <li data-slot="pagination-item" {...props} />
}

type HudPaginationLinkProps = {
  isActive?: boolean
} & Pick<React.ComponentProps<typeof HudButton>, "size"> &
  React.ComponentProps<"a">

function HudPaginationLink({
  className,
  isActive,
  size = "icon",
  ...props
}: HudPaginationLinkProps) {
  return (
    <a
      aria-current={isActive ? "page" : undefined}
      data-slot="pagination-link"
      data-active={isActive}
      className={cn(
        hudButtonVariants({
          variant: isActive ? "outline" : "ghost",
          size: size as
            | "sm"
            | "md"
            | "lg"
            | "default"
            | "xs"
            | "xl"
            | "xxl"
            | null
            | undefined,
        }),
        className
      )}
      {...props}
    />
  )
}

function HudPaginationPrevious({
  className,
  ...props
}: React.ComponentProps<typeof HudPaginationLink>) {
  return (
    <HudPaginationLink
      aria-label="Go to previous page"
      size="default"
      className={cn("gap-1 px-2.5 sm:pl-2.5", className)}
      {...props}
    >
      <ChevronLeftIcon />
      <span className="hidden sm:block">Previous</span>
    </HudPaginationLink>
  )
}

function HudPaginationNext({
  className,
  ...props
}: React.ComponentProps<typeof HudPaginationLink>) {
  return (
    <HudPaginationLink
      aria-label="Go to next page"
      size="default"
      className={cn("gap-1 px-2.5 sm:pr-2.5", className)}
      {...props}
    >
      <span className="hidden sm:block">Next</span>
      <ChevronRightIcon />
    </HudPaginationLink>
  )
}

function HudPaginationEllipsis({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      aria-hidden
      data-slot="pagination-ellipsis"
      className={cn("flex size-9 items-center justify-center", className)}
      {...props}
    >
      <MoreHorizontalIcon className="size-4" />
      <span className="sr-only">More pages</span>
    </span>
  )
}

export {
  HudPagination,
  HudPaginationContent,
  HudPaginationLink,
  HudPaginationItem,
  HudPaginationPrevious,
  HudPaginationNext,
  HudPaginationEllipsis,
}
