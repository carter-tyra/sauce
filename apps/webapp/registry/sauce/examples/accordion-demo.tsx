import {
  HudAccordion,
  HudAccordionContent,
  HudAccordionItem,
  HudAccordionTrigger,
} from "@/registry/sauce/ui/hud-accordion"

export default function AccordionDemo() {
  return (
    <HudAccordion
      type="single"
      collapsible
      className="w-full"
      defaultValue="item-1"
    >
      <HudAccordionItem value="item-1">
        <HudAccordionTrigger className="text-primary/90 font-mono text-sm tracking-[-0.03em]">
          Product Information
        </HudAccordionTrigger>
        <HudAccordionContent className="text-foreground-secondary flex flex-col gap-4 font-mono text-xs tracking-[-0.03em] text-balance">
          <p>
            Our flagship product combines cutting-edge technology with sleek
            design. Built with premium materials, it offers unparalleled
            performance and reliability.
          </p>
          <p>
            Key features include advanced processing capabilities, and an
            intuitive user interface designed for both beginners and experts.
          </p>
        </HudAccordionContent>
      </HudAccordionItem>
      <HudAccordionItem value="item-2">
        <HudAccordionTrigger className="text-primary/90 font-mono text-sm tracking-[-0.03em]">
          Shipping Details
        </HudAccordionTrigger>
        <HudAccordionContent className="text-foreground-secondary flex flex-col gap-4 font-mono text-xs tracking-[-0.03em] text-balance">
          <p>
            We offer worldwide shipping through trusted courier partners.
            Standard delivery takes 3-5 business days, while express shipping
            ensures delivery within 1-2 business days.
          </p>
          <p>
            All orders are carefully packaged and fully insured. Track your
            shipment in real-time through our dedicated tracking portal.
          </p>
        </HudAccordionContent>
      </HudAccordionItem>
      <HudAccordionItem value="item-3">
        <HudAccordionTrigger className="text-primary/90 font-mono text-sm tracking-[-0.03em]">
          Return Policy
        </HudAccordionTrigger>
        <HudAccordionContent className="text-foreground-secondary flex flex-col gap-4 font-mono text-xs tracking-[-0.03em] text-balance">
          <p>
            We stand behind our products with a comprehensive 30-day return
            policy. If you&apos;re not completely satisfied, simply return the
            item in its original condition.
          </p>
          <p>
            Our hassle-free return process includes free return shipping and
            full refunds processed within 48 hours of receiving the returned
            item.
          </p>
        </HudAccordionContent>
      </HudAccordionItem>
    </HudAccordion>
  )
}
