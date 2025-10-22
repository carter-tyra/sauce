import { HudButton } from "@/registry/sauce/ui/hud-button"
import { HudCheckbox } from "@/registry/sauce/ui/hud-checkbox"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
} from "@/registry/sauce/ui/hud-field"
import { HudInput } from "@/registry/sauce/ui/hud-input"
import {
  HudSelect,
  HudSelectContent,
  HudSelectItem,
  HudSelectTrigger,
  HudSelectValue,
} from "@/registry/sauce/ui/hud-select"
import { HudTextarea } from "@/registry/sauce/ui/hud-textarea"

export function FieldDemo() {
  return (
    <div className="w-full max-w-md border p-6">
      <form>
        <FieldGroup>
          <FieldSet>
            <FieldLegend className="text-primary/90 dark:text-foreground font-mono tracking-[-0.03em]">Payment Method</FieldLegend>
            <FieldDescription className="text-foreground-secondary font-mono tracking-[-0.03em]">
              All transactions are secure and encrypted
            </FieldDescription>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="checkout-7j9-card-name-43j" className="font-mono tracking-[-0.03em] text-xs">
                  Name on Card
                </FieldLabel>
                <HudInput
                  id="checkout-7j9-card-name-43j"
                  placeholder="John Doe"
                  className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs"
                  required
                />
              </Field>
              <div className="grid grid-cols-3 gap-4">
                <Field className="col-span-2">
                  <FieldLabel htmlFor="checkout-7j9-card-number-uw1" className="font-mono tracking-[-0.03em] text-xs">
                    Card Number
                  </FieldLabel>
                  <HudInput
                    id="checkout-7j9-card-number-uw1"
                    placeholder="1234 5678 9012 3456"
                    required
                  />
                  <FieldDescription className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs">
                    Enter your 16-digit number.
                  </FieldDescription>
                </Field>
                <Field className="col-span-1">
                  <FieldLabel htmlFor="checkout-7j9-cvv" className="font-mono tracking-[-0.03em] text-xs">CVV</FieldLabel>
                  <HudInput id="checkout-7j9-cvv" placeholder="123" required className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs" />
                </Field>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <Field>
                  <FieldLabel htmlFor="checkout-7j9-exp-month-ts6" className="font-mono tracking-[-0.03em] text-xs">
                    Month
                  </FieldLabel>
                  <HudSelect defaultValue="">
                    <HudSelectTrigger id="checkout-7j9-exp-month-ts6" className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs bg-black/95 border border-border">
                      <HudSelectValue placeholder="MM" className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs" />
                    </HudSelectTrigger>
                    <HudSelectContent>
                      <HudSelectItem value="01" className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs">01</HudSelectItem>
                      <HudSelectItem value="02" className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs">02</HudSelectItem>
                      <HudSelectItem value="03" className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs">03</HudSelectItem>
                      <HudSelectItem value="04" className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs">04</HudSelectItem>
                      <HudSelectItem value="05" className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs">05</HudSelectItem>
                      <HudSelectItem value="06" className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs">06</HudSelectItem>
                      <HudSelectItem value="07" className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs">07</HudSelectItem>
                      <HudSelectItem value="08" className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs">08</HudSelectItem>
                      <HudSelectItem value="09" className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs">09</HudSelectItem>
                      <HudSelectItem value="10" className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs">10</HudSelectItem>
                      <HudSelectItem value="11" className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs">11</HudSelectItem>
                      <HudSelectItem value="12" className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs">12</HudSelectItem>
                    </HudSelectContent>
                  </HudSelect>
                </Field>
                <Field>
                  <FieldLabel htmlFor="checkout-7j9-exp-year-f59" className="font-mono tracking-[-0.03em] text-xs">
                    Year
                  </FieldLabel>
                  <HudSelect defaultValue="">
                    <HudSelectTrigger id="checkout-7j9-exp-year-f59" className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs bg-black/95 border border-border">
                      <HudSelectValue placeholder="YYYY" className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs" />
                    </HudSelectTrigger>
                    <HudSelectContent>
                      <HudSelectItem value="2024" className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs">2024</HudSelectItem>
                      <HudSelectItem value="2025" className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs">2025</HudSelectItem>
                      <HudSelectItem value="2026" className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs">2026</HudSelectItem>
                      <HudSelectItem value="2027" className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs">2027</HudSelectItem>
                      <HudSelectItem value="2028" className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs">2028</HudSelectItem>
                      <HudSelectItem value="2029" className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs">2029</HudSelectItem>
                    </HudSelectContent>
                  </HudSelect>
                </Field>
              </div>
            </FieldGroup>
          </FieldSet>
          <FieldSeparator />
          <FieldSet>
            <FieldLegend className="text-primary/90 dark:text-foreground font-mono tracking-[-0.03em]">Billing Address</FieldLegend>
            <FieldDescription className="text-foreground-secondary font-mono tracking-[-0.03em]">
              The billing address associated with your payment method
            </FieldDescription>
            <FieldGroup>
              <Field orientation="horizontal">
                <HudCheckbox
                  id="checkout-7j9-same-as-shipping-wgm"
                  defaultChecked
                  className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs"
                />
                <FieldLabel
                  htmlFor="checkout-7j9-same-as-shipping-wgm"
                  className="font-mono tracking-[-0.03em] text-xs text-foreground-secondary"
                >
                  Same as shipping address
                </FieldLabel>
              </Field>
            </FieldGroup>
          </FieldSet>
          <FieldSeparator />
          <FieldSet>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="checkout-7j9-optional-comments" className="text-primary/90 dark:text-foreground font-mono tracking-[-0.03em]">
                  Comments
                </FieldLabel>
                <HudTextarea
                  id="checkout-7j9-optional-comments"
                  placeholder="Add any additional comments"
                  className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs bg-black/95 border border-border"
                />
              </Field>
            </FieldGroup>
          </FieldSet>
          <Field orientation="horizontal">
            <HudButton type="submit" className="font-mono tracking-[-0.03em] text-xs text-foreground-secondary bg-black/95 border border-border">Submit</HudButton>
            <HudButton variant="outline" type="button" className="font-mono tracking-[-0.03em] text-xs text-foreground-secondary border border-border">
              Cancel
            </HudButton>
          </Field>
        </FieldGroup>
      </form>
    </div>
  )
}