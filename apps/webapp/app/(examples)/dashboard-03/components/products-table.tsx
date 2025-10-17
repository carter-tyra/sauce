import {
    ArrowUpDownIcon,
    EllipsisVerticalIcon,
    ListFilterIcon,
    PlusIcon,
  } from "lucide-react"
  
  import { HudBadge } from "@/registry/sauce/ui/hud-badge"
  import { HudButton } from "@/registry/sauce/ui/hud-button"
  import {
    HudCard,
    HudCardContent,
    HudCardFooter,
    HudCardHeader,
  } from "@/registry/sauce/ui/hud-card"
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
  import { HudTabs, HudTabsList, HudTabsTrigger } from "@/registry/sauce/ui/hud-tabs"
  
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
      <HudCard className="flex w-full flex-col gap-4">
        <HudCardHeader className="flex flex-row items-center justify-between">
          <HudTabs defaultValue="all">
            <HudTabsList className="w-full @3xl/page:w-fit">
              <HudTabsTrigger value="all">All Products</HudTabsTrigger>
              <HudTabsTrigger value="in-stock">In Stock</HudTabsTrigger>
              <HudTabsTrigger value="low-stock">Low Stock</HudTabsTrigger>
              <HudTabsTrigger value="add-product" asChild>
                <button>
                  <PlusIcon />
                </button>
              </HudTabsTrigger>
            </HudTabsList>
          </HudTabs>
          <div className="hidden items-center gap-2 **:data-[slot=button]:size-8 **:data-[slot=select-trigger]:h-8 @3xl/page:flex">
            <HudSelect defaultValue="all">
              <HudSelectTrigger>
                <span className="text-muted-foreground text-sm">Category:</span>
                <HudSelectValue placeholder="Select a product" />
              </HudSelectTrigger>
              <HudSelectContent>
                <HudSelectItem value="all">All</HudSelectItem>
                <HudSelectItem value="in-stock">In Stock</HudSelectItem>
                <HudSelectItem value="low-stock">Low Stock</HudSelectItem>
                <HudSelectItem value="archived">Archived</HudSelectItem>
              </HudSelectContent>
            </HudSelect>
            <HudSelect defaultValue="all">
              <HudSelectTrigger>
                <span className="text-muted-foreground text-sm">Price:</span>
                <HudSelectValue placeholder="Select a product" />
              </HudSelectTrigger>
              <HudSelectContent>
                <HudSelectItem value="all">$100-$200</HudSelectItem>
                <HudSelectItem value="in-stock">$200-$300</HudSelectItem>
                <HudSelectItem value="low-stock">$300-$400</HudSelectItem>
                <HudSelectItem value="archived">$400-$500</HudSelectItem>
              </HudSelectContent>
            </HudSelect>
            <HudSelect defaultValue="all">
              <HudSelectTrigger>
                <span className="text-muted-foreground text-sm">Status:</span>
                <HudSelectValue placeholder="Select a product" />
              </HudSelectTrigger>
              <HudSelectContent>
                <HudSelectItem value="all">In Stock</HudSelectItem>
                <HudSelectItem value="in-stock">Low Stock</HudSelectItem>
                <HudSelectItem value="low-stock">Archived</HudSelectItem>
                <HudSelectItem value="archived">Archived</HudSelectItem>
              </HudSelectContent>
            </HudSelect>
            <HudButton variant="outline" size="icon">
              <ListFilterIcon />
            </HudButton>
            <HudButton variant="outline" size="icon">
              <ArrowUpDownIcon />
            </HudButton>
          </div>
        </HudCardHeader>
        <HudCardContent>
          <HudTable>
            <HudTableHeader>
              <HudTableRow>
                <HudTableHead className="w-12 px-4">
                  <HudCheckbox />
                </HudTableHead>
                <HudTableHead>Product</HudTableHead>
                <HudTableHead className="text-right">Price</HudTableHead>
                <HudTableHead className="text-right">Stock</HudTableHead>
                <HudTableHead>Status</HudTableHead>
                <HudTableHead>Date Added</HudTableHead>
                <HudTableHead />
              </HudTableRow>
            </HudTableHeader>
            <HudTableBody className="**:data-[slot=table-cell]:py-2.5">
              {products.map((product) => (
                <HudTableRow key={product.id}>
                  <HudTableCell className="px-4">
                    <HudCheckbox />
                  </HudTableCell>
                  <HudTableCell className="font-medium">{product.name}</HudTableCell>
                  <HudTableCell className="text-right">
                    ${product.price.toFixed(2)}
                  </HudTableCell>
                  <HudTableCell className="text-right">{product.stock}</HudTableCell>
                  <HudTableCell>
                    <HudBadge
                      variant="secondary"
                      className={
                        product.status === "Low Stock"
                          ? "border-orange-700 bg-transparent text-orange-700 dark:border-orange-700 dark:bg-transparent dark:text-orange-700"
                          : "bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-100"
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
                        <HudButton variant="ghost" size="icon" className="size-6">
                          <EllipsisVerticalIcon />
                        </HudButton>
                      </HudDropdownMenuTrigger>
                      <HudDropdownMenuContent align="end">
                        <HudDropdownMenuItem>Edit</HudDropdownMenuItem>
                        <HudDropdownMenuItem variant="destructive">
                          Delete
                        </HudDropdownMenuItem>
                      </HudDropdownMenuContent>
                    </HudDropdownMenu>
                  </HudTableCell>
                </HudTableRow>
              ))}
            </HudTableBody>
          </HudTable>
        </HudCardContent>
        <HudCardFooter className="flex flex-col items-center justify-between border-t pt-6 @3xl/page:flex-row">
          <div className="text-muted-foreground hidden text-sm @3xl/page:block">
            Showing 1-10 of 100 products
          </div>
          <HudPagination className="mx-0 w-fit">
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
                <HudPaginationLink href="#" />
              </HudPaginationItem>
            </HudPaginationContent>
          </HudPagination>
        </HudCardFooter>
      </HudCard>
    )
  }