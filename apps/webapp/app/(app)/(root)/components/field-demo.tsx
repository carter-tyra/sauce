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
            <FieldLegend>Payment Method</FieldLegend>
            <FieldDescription>
              All transactions are secure and encrypted
            </FieldDescription>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="checkout-7j9-card-name-43j">
                  Name on Card
                </FieldLabel>
                <HudInput
                  id="checkout-7j9-card-name-43j"
                  placeholder="John Doe"
                  required
                />
              </Field>
              <div className="grid grid-cols-3 gap-4">
                <Field className="col-span-2">
                  <FieldLabel htmlFor="checkout-7j9-card-number-uw1">
                    Card Number
                  </FieldLabel>
                  <HudInput
                    id="checkout-7j9-card-number-uw1"
                    placeholder="1234 5678 9012 3456"
                    required
                  />
                  <FieldDescription>
                    Enter your 16-digit number.
                  </FieldDescription>
                </Field>
                <Field className="col-span-1">
                  <FieldLabel htmlFor="checkout-7j9-cvv">CVV</FieldLabel>
                  <HudInput id="checkout-7j9-cvv" placeholder="123" required />
                </Field>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <Field>
                  <FieldLabel htmlFor="checkout-7j9-exp-month-ts6">
                    Month
                  </FieldLabel>
                  <HudSelect defaultValue="">
                    <HudSelectTrigger id="checkout-7j9-exp-month-ts6">
                      <HudSelectValue placeholder="MM" />
                    </HudSelectTrigger>
                    <HudSelectContent>
                      <HudSelectItem value="01">01</HudSelectItem>
                      <HudSelectItem value="02">02</HudSelectItem>
                      <HudSelectItem value="03">03</HudSelectItem>
                      <HudSelectItem value="04">04</HudSelectItem>
                      <HudSelectItem value="05">05</HudSelectItem>
                      <HudSelectItem value="06">06</HudSelectItem>
                      <HudSelectItem value="07">07</HudSelectItem>
                      <HudSelectItem value="08">08</HudSelectItem>
                      <HudSelectItem value="09">09</HudSelectItem>
                      <HudSelectItem value="10">10</HudSelectItem>
                      <HudSelectItem value="11">11</HudSelectItem>
                      <HudSelectItem value="12">12</HudSelectItem>
                    </HudSelectContent>
                  </HudSelect>
                </Field>
                <Field>
                  <FieldLabel htmlFor="checkout-7j9-exp-year-f59">
                    Year
                  </FieldLabel>
                  <HudSelect defaultValue="">
                    <HudSelectTrigger id="checkout-7j9-exp-year-f59">
                      <HudSelectValue placeholder="YYYY" />
                    </HudSelectTrigger>
                    <HudSelectContent>
                      <HudSelectItem value="2024">2024</HudSelectItem>
                      <HudSelectItem value="2025">2025</HudSelectItem>
                      <HudSelectItem value="2026">2026</HudSelectItem>
                      <HudSelectItem value="2027">2027</HudSelectItem>
                      <HudSelectItem value="2028">2028</HudSelectItem>
                      <HudSelectItem value="2029">2029</HudSelectItem>
                    </HudSelectContent>
                  </HudSelect>
                </Field>
              </div>
            </FieldGroup>
          </FieldSet>
          <FieldSeparator />
          <FieldSet>
            <FieldLegend>Billing Address</FieldLegend>
            <FieldDescription>
              The billing address associated with your payment method
            </FieldDescription>
            <FieldGroup>
              <Field orientation="horizontal">
                <HudCheckbox
                  id="checkout-7j9-same-as-shipping-wgm"
                  defaultChecked
                />
                <FieldLabel
                  htmlFor="checkout-7j9-same-as-shipping-wgm"
                  className="font-normal"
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
                <FieldLabel htmlFor="checkout-7j9-optional-comments">
                  Comments
                </FieldLabel>
                <HudTextarea
                  id="checkout-7j9-optional-comments"
                  placeholder="Add any additional comments"
                />
              </Field>
            </FieldGroup>
          </FieldSet>
          <Field orientation="horizontal">
            <HudButton type="submit">Submit</HudButton>
            <HudButton variant="outline" type="button">
              Cancel
            </HudButton>
          </Field>
        </FieldGroup>
      </form>
    </div>
  )
}