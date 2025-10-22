import {
  ArrowUpDownIcon,
  EllipsisVerticalIcon,
  ListFilterIcon,
  PlusIcon,
} from "lucide-react"

import { HudBadge } from "@/registry/sauce/ui/hud-badge"
import { HudButton } from "@/registry/sauce/ui/hud-button"
import { HudCheckbox } from "@/registry/sauce/ui/hud-checkbox"
import {
  HudDropdownMenu,
  HudDropdownMenuContent,
  HudDropdownMenuItem,
  HudDropdownMenuTrigger,
} from "@/registry/sauce/ui/hud-dropdown-menu"
import {
  HudPagination,
  HudPaginationContent,
  HudPaginationEllipsis,
  HudPaginationItem,
  HudPaginationLink,
  HudPaginationNext,
  HudPaginationPrevious,
} from "@/registry/sauce/ui/hud-pagination"
import {
  HudSelect,
  HudSelectContent,
  HudSelectItem,
  HudSelectTrigger,
  HudSelectValue,
} from "@/registry/sauce/ui/hud-select"
import {
  HudTable,
  HudTableBody,
  HudTableCell,
  HudTableHead,
  HudTableHeader,
  HudTableRow,
} from "@/registry/sauce/ui/hud-table"
import {
  HudTabs,
  HudTabsList,
  HudTabsTrigger,
} from "@/registry/sauce/ui/hud-tabs"

export function ProductsTable({
  products,
}: {
  products: {
    id: string
    name: string
    price: number
    stock: number
    dateAdded: string
    status: string
  }[]
}) {
  return (
    <div className="flex w-full flex-col gap-4">
      <div className="flex items-center justify-between gap-4">
        <HudTabs defaultValue="all">
          <HudTabsList>
            <HudTabsTrigger
              value="all"
              className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
            >
              All Products
            </HudTabsTrigger>
            <HudTabsTrigger
              value="in-stock"
              className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
            >
              In Stock
            </HudTabsTrigger>
            <HudTabsTrigger
              value="low-stock"
              className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
            >
              Low Stock
            </HudTabsTrigger>
            <HudTabsTrigger
              value="archived"
              className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
            >
              Archived
            </HudTabsTrigger>
            <HudTabsTrigger
              value="add-product"
              asChild
              className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
            >
              <button>
                <PlusIcon className="text-foreground-secondary" />
              </button>
            </HudTabsTrigger>
          </HudTabsList>
        </HudTabs>
        <div className="flex items-center gap-2 **:data-[slot=button]:size-8 **:data-[slot=select-trigger]:h-8">
          <HudSelect defaultValue="all">
            <HudSelectTrigger>
              <span className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                Category:
              </span>
              <HudSelectValue
                placeholder="Select a product"
                className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
              />
            </HudSelectTrigger>
            <HudSelectContent>
              <HudSelectItem
                value="all"
                className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
              >
                All
              </HudSelectItem>
              <HudSelectItem
                value="in-stock"
                className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
              >
                In Stock
              </HudSelectItem>
              <HudSelectItem
                value="low-stock"
                className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
              >
                Low Stock
              </HudSelectItem>
              <HudSelectItem
                value="archived"
                className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
              >
                Archived
              </HudSelectItem>
            </HudSelectContent>
          </HudSelect>
          <HudSelect defaultValue="all">
            <HudSelectTrigger>
              <span className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                Price:
              </span>
              <HudSelectValue placeholder="Select a product" />
            </HudSelectTrigger>
            <HudSelectContent>
              <HudSelectItem
                value="all"
                className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
              >
                $100-$200
              </HudSelectItem>
              <HudSelectItem
                value="in-stock"
                className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
              >
                $200-$300
              </HudSelectItem>
              <HudSelectItem
                value="low-stock"
                className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
              >
                $300-$400
              </HudSelectItem>
              <HudSelectItem
                value="archived"
                className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
              >
                $400-$500
              </HudSelectItem>
            </HudSelectContent>
          </HudSelect>
          <HudSelect defaultValue="all">
            <HudSelectTrigger>
              <span className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                Status:
              </span>
              <HudSelectValue placeholder="Select a product" />
            </HudSelectTrigger>
            <HudSelectContent>
              <HudSelectItem
                value="all"
                className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
              >
                In Stock
              </HudSelectItem>
              <HudSelectItem
                value="in-stock"
                className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
              >
                Low Stock
              </HudSelectItem>
              <HudSelectItem
                value="low-stock"
                className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
              >
                Archived
              </HudSelectItem>
              <HudSelectItem
                value="archived"
                className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
              >
                Archived
              </HudSelectItem>
            </HudSelectContent>
          </HudSelect>
          <HudButton
            variant="outline"
            size="icon"
            className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
          >
            <ListFilterIcon className="text-foreground-secondary" />
          </HudButton>
          <HudButton
            variant="outline"
            size="icon"
            className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
          >
            <ArrowUpDownIcon className="text-foreground-secondary" />
          </HudButton>
        </div>
      </div>
      <div className="">
        <HudTable>
          <HudTableHeader className="bg-muted/50">
            <HudTableRow className="!border-0">
              <HudTableHead className="w-12 px-4">
                <HudCheckbox className="text-foreground-secondary" />
              </HudTableHead>
              <HudTableHead className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                Product
              </HudTableHead>
              <HudTableHead className="text-foreground-secondary text-right font-mono text-xs tracking-[-0.03em]">
                Price
              </HudTableHead>
              <HudTableHead className="text-foreground-secondary text-right font-mono text-xs tracking-[-0.03em]">
                Stock
              </HudTableHead>
              <HudTableHead className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                Status
              </HudTableHead>
              <HudTableHead className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                Date Added
              </HudTableHead>
              <HudTableHead className="" />
            </HudTableRow>
          </HudTableHeader>
          <HudTableBody className="**:data-[slot=table-cell]:py-2.5">
            {products.map((product) => (
              <HudTableRow key={product.id}>
                <HudTableCell className="px-4">
                  <HudCheckbox />
                </HudTableCell>
                <HudTableCell className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                  {product.name}
                </HudTableCell>
                <HudTableCell className="text-foreground-secondary text-right font-mono text-xs tracking-[-0.03em]">
                  ${product.price.toFixed(2)}
                </HudTableCell>
                <HudTableCell className="text-foreground-secondary text-right font-mono text-xs tracking-[-0.03em]">
                  {product.stock}
                </HudTableCell>
                <HudTableCell>
                  <HudBadge
                    variant="secondary"
                    className={
                      product.status === "Low Stock"
                        ? "border-orange-500 bg-transparent font-mono text-xs tracking-[-0.03em] text-orange-500 dark:border-orange-500 dark:bg-transparent dark:text-orange-500"
                        : "bg-green-100 font-mono text-xs tracking-[-0.03em] text-green-800 dark:bg-green-900 dark:text-green-100"
                    }
                  >
                    {product.status}
                  </HudBadge>
                </HudTableCell>
                <HudTableCell>
                  {new Date(product.dateAdded).toLocaleDateString("en-US", {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })}
                </HudTableCell>
                <HudTableCell>
                  <HudDropdownMenu>
                    <HudDropdownMenuTrigger asChild>
                      <HudButton
                        variant="ghost"
                        size="icon"
                        className="text-foreground-secondary size-6 font-mono text-xs tracking-[-0.03em]"
                      >
                        <EllipsisVerticalIcon className="text-foreground-secondary" />
                      </HudButton>
                    </HudDropdownMenuTrigger>
                    <HudDropdownMenuContent align="end">
                      <HudDropdownMenuItem className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                        Edit
                      </HudDropdownMenuItem>
                      <HudDropdownMenuItem
                        variant="destructive"
                        className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
                      >
                        Delete
                      </HudDropdownMenuItem>
                    </HudDropdownMenuContent>
                  </HudDropdownMenu>
                </HudTableCell>
              </HudTableRow>
            ))}
          </HudTableBody>
        </HudTable>
      </div>
      <div className="flex justify-end">
        <HudPagination>
          <HudPaginationContent>
            <HudPaginationItem>
              <HudPaginationPrevious
                href="#"
                className="text-foreground-secondary text-xs"
              />
            </HudPaginationItem>
            <HudPaginationItem>
              <HudPaginationLink
                href="#"
                className="text-foreground-secondary font-mono text-xs"
              >
                1
              </HudPaginationLink>
            </HudPaginationItem>
            <HudPaginationItem>
              <HudPaginationLink
                href="#"
                isActive
                className="text-foreground-secondary font-mono text-xs"
              >
                2
              </HudPaginationLink>
            </HudPaginationItem>
            <HudPaginationItem>
              <HudPaginationLink
                href="#"
                className="text-foreground-secondary font-mono text-xs"
              >
                3
              </HudPaginationLink>
            </HudPaginationItem>
            <HudPaginationItem>
              <HudPaginationEllipsis className="text-foreground-secondary font-mono text-xs" />
            </HudPaginationItem>
            <HudPaginationItem>
              <HudPaginationNext
                href="#"
                className="text-foreground-secondary font-mono text-xs"
              />
            </HudPaginationItem>
          </HudPaginationContent>
        </HudPagination>
      </div>
    </div>
  )
}
