import {
  HudPagination,
  HudPaginationContent,
  HudPaginationEllipsis,
  HudPaginationItem,
  HudPaginationLink,
  HudPaginationNext,
  HudPaginationPrevious,
} from "@/registry/sauce/ui/hud-pagination"

export default function PaginationDemo() {
  return (
    <HudPagination>
      <HudPaginationContent>
        <HudPaginationItem>
          <HudPaginationPrevious
            href="#"
            className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
          />
        </HudPaginationItem>
        <HudPaginationItem>
          <HudPaginationLink
            href="#"
            className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
          >
            1
          </HudPaginationLink>
        </HudPaginationItem>
        <HudPaginationItem>
          <HudPaginationLink href="#" isActive>
            <span className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
              2
            </span>
          </HudPaginationLink>
        </HudPaginationItem>
        <HudPaginationItem>
          <HudPaginationLink
            href="#"
            className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
          >
            3
          </HudPaginationLink>
        </HudPaginationItem>
        <HudPaginationItem>
          <HudPaginationEllipsis className="text-foreground-secondary" />
        </HudPaginationItem>
        <HudPaginationItem>
          <HudPaginationNext
            href="#"
            className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
          />
        </HudPaginationItem>
      </HudPaginationContent>
    </HudPagination>
  )
}
