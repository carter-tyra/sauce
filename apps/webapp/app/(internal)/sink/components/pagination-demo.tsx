import {
  HudPagination,
  HudPaginationContent,
  HudPaginationEllipsis,
  HudPaginationItem,
  HudPaginationLink,
  HudPaginationNext,
  HudPaginationPrevious,
} from "@/registry/sauce/ui/hud-pagination"

export function PaginationDemo() {
  return (
    <div className="flex flex-col gap-6">
      <HudPagination>
        <HudPaginationContent>
          <HudPaginationItem>
            <HudPaginationPrevious href="#" />
          </HudPaginationItem>
          <HudPaginationItem>
            <HudPaginationLink href="#">1</HudPaginationLink>
          </HudPaginationItem>
          <HudPaginationItem>
            <HudPaginationLink href="#" isActive>
              2
            </HudPaginationLink>
          </HudPaginationItem>
          <HudPaginationItem>
            <HudPaginationLink href="#">3</HudPaginationLink>
          </HudPaginationItem>
          <HudPaginationItem>
            <HudPaginationEllipsis />
          </HudPaginationItem>
          <HudPaginationItem>
            <HudPaginationNext href="#" />
          </HudPaginationItem>
        </HudPaginationContent>
      </HudPagination>
    </div>
  )
}
