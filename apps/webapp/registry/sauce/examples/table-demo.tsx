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
    paymentMethod: "Credit Card",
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
    paymentMethod: "Credit Card",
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
    paymentMethod: "Credit Card",
  },
]

export default function TableDemo() {
  return (
    <HudTable>
      <HudTableCaption className="text-foreground-secondary font-mono text-xs tracking-[-0.03em] uppercase">
        A list of your recent invoices.
      </HudTableCaption>
      <HudTableHeader>
        <HudTableRow>
          <HudTableHead className="text-primary/90 w-[100px] font-mono text-xs tracking-[-0.03em] uppercase">
            Invoice
          </HudTableHead>
          <HudTableHead className="text-primary/90 font-mono text-xs tracking-[-0.03em] uppercase">
            Status
          </HudTableHead>
          <HudTableHead className="text-primary/90 font-mono text-xs tracking-[-0.03em] uppercase">
            Method
          </HudTableHead>
          <HudTableHead className="text-primary/90 text-right font-mono text-xs tracking-[-0.03em] uppercase">
            Amount
          </HudTableHead>
        </HudTableRow>
      </HudTableHeader>
      <HudTableBody>
        {invoices.map((invoice) => (
          <HudTableRow key={invoice.invoice}>
            <HudTableCell className="text-foreground-secondary font-mono text-xs font-medium tracking-[-0.03em] uppercase">
              {invoice.invoice}
            </HudTableCell>
            <HudTableCell className="text-foreground-secondary font-mono text-xs tracking-[-0.03em] uppercase">
              {invoice.paymentStatus}
            </HudTableCell>
            <HudTableCell className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
              {invoice.paymentMethod}
            </HudTableCell>
            <HudTableCell className="text-foreground-secondary text-right font-mono text-xs tracking-[-0.03em] uppercase">
              {invoice.totalAmount}
            </HudTableCell>
          </HudTableRow>
        ))}
      </HudTableBody>
      <HudTableFooter>
        <HudTableRow>
          <HudTableCell
            colSpan={3}
            className="text-primary/90 font-mono text-xs tracking-[-0.03em] uppercase"
          >
            Total
          </HudTableCell>
          <HudTableCell className="text-primary/90 text-right font-mono text-xs tracking-[-0.03em] uppercase">
            $2,500.00
          </HudTableCell>
        </HudTableRow>
      </HudTableFooter>
    </HudTable>
  )
}
