import {
  HudTable,
  HudTableBody,
  HudTableCaption,
  HudTableCell,
  HudTableFooter,
  HudTableHead,
  HudTableHeader,
  HudTableRow,
} from "@/registry/sauce/ui/hud-table"

const invoices = [
  {
    invoice: "INV001",
    paymentStatus: "Paid",
    totalAmount: "$250.00",
    paymentMethod: "Credit HudCard",
  },
  {
    invoice: "INV002",
    paymentStatus: "Pending",
    totalAmount: "$150.00",
    paymentMethod: "PayPal",
  },
  {
    invoice: "INV003",
    paymentStatus: "Unpaid",
    totalAmount: "$350.00",
    paymentMethod: "Bank Transfer",
  },
  {
    invoice: "INV004",
    paymentStatus: "Paid",
    totalAmount: "$450.00",
    paymentMethod: "Credit HudCard",
  },
  {
    invoice: "INV005",
    paymentStatus: "Paid",
    totalAmount: "$550.00",
    paymentMethod: "PayPal",
  },
  {
    invoice: "INV006",
    paymentStatus: "Pending",
    totalAmount: "$200.00",
    paymentMethod: "Bank Transfer",
  },
  {
    invoice: "INV007",
    paymentStatus: "Unpaid",
    totalAmount: "$300.00",
    paymentMethod: "Credit HudCard",
  },
]

export function TableDemo() {
  return (
    <HudTable>
      <HudTableCaption>A list of your recent invoices.</HudTableCaption>
      <HudTableHeader>
        <HudTableRow>
          <HudTableHead className="w-[100px]">Invoice</HudTableHead>
          <HudTableHead>Status</HudTableHead>
          <HudTableHead>Method</HudTableHead>
          <HudTableHead className="text-right">Amount</HudTableHead>
        </HudTableRow>
      </HudTableHeader>
      <HudTableBody>
        {invoices.map((invoice) => (
          <HudTableRow key={invoice.invoice}>
            <HudTableCell className="font-medium">{invoice.invoice}</HudTableCell>
            <HudTableCell>{invoice.paymentStatus}</HudTableCell>
            <HudTableCell>{invoice.paymentMethod}</HudTableCell>
            <HudTableCell className="text-right">{invoice.totalAmount}</HudTableCell>
          </HudTableRow>
        ))}
      </HudTableBody>
      <HudTableFooter>
        <HudTableRow>
          <HudTableCell colSpan={3}>Total</HudTableCell>
          <HudTableCell className="text-right">$2,500.00</HudTableCell>
        </HudTableRow>
      </HudTableFooter>
    </HudTable>
  )
}
