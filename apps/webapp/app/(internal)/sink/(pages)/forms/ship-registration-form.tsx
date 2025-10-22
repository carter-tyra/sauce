import { HudButton } from "@/registry/sauce/ui/hud-button"
import { HudCheckbox } from "@/registry/sauce/ui/hud-checkbox"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
  FieldTitle,
} from "@/registry/sauce/ui/hud-field"
import { HudInput } from "@/registry/sauce/ui/hud-input"
import {
  HudInputGroup,
  HudInputGroupAddon,
  HudInputGroupButton,
  HudInputGroupInput,
} from "@/registry/sauce/ui/hud-input-group"
import {
  HudRadioGroup,
  HudRadioGroupItem,
} from "@/registry/sauce/ui/hud-radio-group"
import {
  HudSelect,
  HudSelectContent,
  HudSelectItem,
  HudSelectTrigger,
  HudSelectValue,
} from "@/registry/sauce/ui/hud-select"
import { HudTextarea } from "@/registry/sauce/ui/hud-textarea"

export function ShipRegistrationForm() {
  return (
    <div className="flex max-w-md flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-bold tracking-tight">
          Join us in SF or online on October 23
        </h1>
        <FieldDescription>
          Already signed up? <a href="#">Log in</a>
        </FieldDescription>
      </div>
      <form>
        <FieldGroup>
          <FieldSet>
            <FieldLegend>1. Select your ticket type</FieldLegend>
            <FieldDescription>
              Select your ticket type to join us in San Francisco or online on
              October 23.
            </FieldDescription>
            <Field>
              <HudRadioGroup>
                <FieldLabel htmlFor="in-person">
                  <Field orientation="horizontal">
                    <FieldContent>
                      <FieldTitle>In Person</FieldTitle>
                      <FieldDescription>
                        Join us in San Francisco on October 23.
                      </FieldDescription>
                    </FieldContent>
                    <HudRadioGroupItem value="in-person" id="in-person" />
                  </Field>
                </FieldLabel>
                <FieldLabel htmlFor="online">
                  <Field orientation="horizontal">
                    <FieldContent>
                      <FieldTitle>Online</FieldTitle>
                      <FieldDescription>
                        Join us online on October 23.
                      </FieldDescription>
                    </FieldContent>
                    <HudRadioGroupItem value="online" id="online" />
                  </Field>
                </FieldLabel>
              </HudRadioGroup>
            </Field>
          </FieldSet>
          <Field orientation="horizontal">
            <HudCheckbox id="next-conf" />
            <FieldLabel htmlFor="next-conf">
              Also sign up for Next.js Conf 2025
            </FieldLabel>
          </Field>
          <FieldSet>
            <FieldLegend>2. Complete your attendee information</FieldLegend>
            <FieldDescription>
              By entering your information, you acknowledge that you have read
              and agree to the <a href="#">Terms of Service</a> and{" "}
              <a href="#">Privacy Policy</a>.
            </FieldDescription>
            <FieldGroup className="grid grid-cols-2 gap-x-4">
              <Field>
                <FieldLabel htmlFor="first-name">First Name</FieldLabel>
                <HudInput id="first-name" placeholder="Jane" required />
              </Field>
              <Field>
                <FieldLabel htmlFor="last-name">Last Name</FieldLabel>
                <HudInput id="last-name" placeholder="Doe" required />
              </Field>
              <Field>
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <HudInput id="email" placeholder="jane.doe@example.com" required />
              </Field>
              <Field>
                <FieldLabel htmlFor="company">Company</FieldLabel>
                <HudInput id="company" placeholder="Example Inc." required />
              </Field>
              <Field>
                <FieldLabel htmlFor="job-title">Job Title</FieldLabel>
                <HudInput
                  id="job-title"
                  placeholder="Software Engineer"
                  required
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="country">Country</FieldLabel>
                <HudSelect>
                  <HudSelectTrigger>
                    <HudSelectValue placeholder="Select a country" />
                  </HudSelectTrigger>
                  <HudSelectContent>
                    <HudSelectItem value="us">United States</HudSelectItem>
                    <HudSelectItem value="uk">United Kingdom</HudSelectItem>
                    <HudSelectItem value="ca">Canada</HudSelectItem>
                  </HudSelectContent>
                </HudSelect>
              </Field>
              <Field className="col-span-2">
                <FieldLabel htmlFor="topics">
                  What AI-related topics are you most curious about?
                </FieldLabel>
                <HudTextarea
                  id="topics"
                  placeholder="Agents, Security, Improving UX/Personalization, etc."
                  className="min-h-[100px]"
                />
              </Field>
              <Field className="col-span-2">
                <FieldLabel htmlFor="workloads">
                  What types of AI workloads are you tackling right now?
                </FieldLabel>
                <HudTextarea id="workloads" className="min-h-[100px]" />
              </Field>
            </FieldGroup>
          </FieldSet>
          <FieldSet>
            <FieldLegend>3. Buy your ticket</FieldLegend>
            <FieldDescription>
              Enter your card details to purchase your ticket.
            </FieldDescription>
            <FieldGroup className="grid grid-cols-2 gap-x-4">
              <Field className="col-span-2">
                <FieldLabel htmlFor="card-number">Card Number</FieldLabel>
                <HudInput
                  id="card-number"
                  placeholder="1234 5678 9012 3456"
                  required
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="expiry-date">Expiry Date</FieldLabel>
                <HudInput id="expiry-date" placeholder="MM/YY" required />
              </Field>
              <Field>
                <FieldLabel htmlFor="cvv">CVV</FieldLabel>
                <HudInput id="cvv" placeholder="123" required />
              </Field>
              <Field className="col-span-2">
                <FieldLabel htmlFor="promo-code">Promo Code</FieldLabel>
                <HudInputGroup>
                  <HudInputGroupInput id="promo-code" placeholder="PROMO10" />
                  <HudInputGroupAddon align="inline-end">
                    <HudInputGroupButton>Apply</HudInputGroupButton>
                  </HudInputGroupAddon>
                </HudInputGroup>
              </Field>
            </FieldGroup>
          </FieldSet>
          <Field>
            <HudButton type="submit">Purchase Ticket</HudButton>
            <FieldDescription>
              By clicking Purchase Ticket, you agree to the{" "}
              <a href="#">Terms of Service</a> and{" "}
              <a href="#">Privacy Policy</a>.
            </FieldDescription>
          </Field>
        </FieldGroup>
      </form>
    </div>
  )
}