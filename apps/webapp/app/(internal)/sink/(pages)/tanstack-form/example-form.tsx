/* eslint-disable react/no-children-prop */
"use client"

import * as React from "react"
import { useForm } from "@tanstack/react-form"
import { format } from "date-fns"

import { HudButton } from "@/registry/sauce/ui/hud-button"
import { HudCalendar } from "@/registry/sauce/ui/hud-calendar"
import {
  HudCard,
  HudCardContent,
  HudCardDescription,
  HudCardFooter,
  HudCardHeader,
  HudCardTitle,
} from "@/registry/sauce/ui/hud-card"
import { HudCheckbox } from "@/registry/sauce/ui/hud-checkbox"
import {
  HudDialog,
  HudDialogContent,
  HudDialogDescription,
  HudDialogHeader,
  HudDialogTitle,
} from "@/registry/sauce/ui/hud-dialog"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldTitle,
} from "@/registry/sauce/ui/hud-field"
import { HudInput } from "@/registry/sauce/ui/hud-input"
import {
  HudPopover,
  HudPopoverContent,
  HudPopoverTrigger,
} from "@/registry/sauce/ui/hud-popover"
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
import { HudSlider } from "@/registry/sauce/ui/hud-slider"
import { HudSwitch } from "@/registry/sauce/ui/hud-switch"
import { HudTextarea } from "@/registry/sauce/ui/hud-textarea"
import {
  HudToggleGroup,
  HudToggleGroupItem,
} from "@/registry/sauce/ui/hud-toggle-group"
import { addons, exampleFormSchema } from "@/app/(internal)/sink/(pages)/schema"

export function ExampleForm() {
  const form = useForm({
    defaultValues: {
      name: "",
      email: "",
      plan: "",
      billingPeriod: "",
      addons: ["analytics"],
      emailNotifications: false,
      teamSize: 1,
      comments: "",
      startDate: new Date(),
      theme: "system",
      password: "",
    },
    validators: {
      onChange: exampleFormSchema,
    },
    onSubmit: async ({ value }) => {
      setValues(value)
      setOpen(true)
    },
  })
  const [values, setValues] = React.useState<typeof form.state.values>()
  const [open, setOpen] = React.useState(false)

  return (
    <>
      <HudCard className="w-full max-w-sm">
        <HudCardHeader className="border-b">
          <HudCardTitle>Example Form</HudCardTitle>
          <HudCardDescription>
            This is an example form using TanStack Form.
          </HudCardDescription>
        </HudCardHeader>
        <HudCardContent>
          <form
            id="example-form"
            onSubmit={(e) => {
              e.preventDefault()
              e.stopPropagation()
              void form.handleSubmit()
            }}
          >
            <FieldGroup>
              <form.Field
                name="name"
                children={(field) => {
                  const isInvalid =
                    field.state.meta.isTouched && !field.state.meta.isValid
                  return (
                    <Field data-invalid={isInvalid}>
                      <FieldLabel htmlFor={field.name}>Name</FieldLabel>
                      <HudInput
                        id={field.name}
                        name={field.name}
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={(e) => field.handleChange(e.target.value)}
                        aria-invalid={isInvalid}
                        autoComplete="off"
                      />
                      <FieldDescription>Enter your name</FieldDescription>
                      {isInvalid && (
                        <FieldError errors={field.state.meta.errors} />
                      )}
                    </Field>
                  )
                }}
              />
              <form.Field
                name="email"
                children={(field) => {
                  const isInvalid =
                    field.state.meta.isTouched && !field.state.meta.isValid
                  return (
                    <Field data-invalid={isInvalid}>
                      <FieldLabel htmlFor={field.name}>Email</FieldLabel>
                      <HudInput
                        id={field.name}
                        name={field.name}
                        type="email"
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={(e) => field.handleChange(e.target.value)}
                        aria-invalid={isInvalid}
                        autoComplete="off"
                      />
                      <FieldDescription>
                        Enter your email address
                      </FieldDescription>
                      {isInvalid && (
                        <FieldError errors={field.state.meta.errors} />
                      )}
                    </Field>
                  )
                }}
              />
              <FieldSeparator />
              <form.Field
                name="plan"
                children={(field) => {
                  const isInvalid =
                    field.state.meta.isTouched && !field.state.meta.isValid
                  return (
                    <FieldSet data-invalid={isInvalid}>
                      <FieldLegend>Subscription Plan</FieldLegend>
                      <FieldDescription>
                        Choose your subscription plan.
                      </FieldDescription>
                      <HudRadioGroup
                        name={field.name}
                        value={field.state.value}
                        onValueChange={field.handleChange}
                        aria-invalid={isInvalid}
                      >
                        <FieldLabel htmlFor="basic">
                          <Field orientation="horizontal">
                            <FieldContent>
                              <FieldTitle>Basic</FieldTitle>
                              <FieldDescription>
                                For individuals and small teams
                              </FieldDescription>
                            </FieldContent>
                            <HudRadioGroupItem
                              value="basic"
                              id="basic"
                              aria-invalid={isInvalid}
                            />
                          </Field>
                        </FieldLabel>
                        <FieldLabel htmlFor="pro">
                          <Field orientation="horizontal">
                            <FieldContent>
                              <FieldTitle>Pro</FieldTitle>
                              <FieldDescription>
                                For businesses with higher demands
                              </FieldDescription>
                            </FieldContent>
                            <HudRadioGroupItem
                              value="pro"
                              id="pro"
                              aria-invalid={isInvalid}
                            />
                          </Field>
                        </FieldLabel>
                      </HudRadioGroup>
                      {isInvalid && (
                        <FieldError errors={field.state.meta.errors} />
                      )}
                    </FieldSet>
                  )
                }}
              />
              <FieldSeparator />
              <form.Field
                name="billingPeriod"
                children={(field) => {
                  const isInvalid =
                    field.state.meta.isTouched && !field.state.meta.isValid
                  return (
                    <Field data-invalid={isInvalid}>
                      <FieldLabel htmlFor={field.name}>
                        Billing Period
                      </FieldLabel>
                      <HudSelect
                        name={field.name}
                        value={field.state.value}
                        onValueChange={field.handleChange}
                        aria-invalid={isInvalid}
                      >
                        <HudSelectTrigger id={field.name}>
                          <HudSelectValue placeholder="Select billing period" />
                        </HudSelectTrigger>
                        <HudSelectContent>
                          <HudSelectItem value="monthly">Monthly</HudSelectItem>
                          <HudSelectItem value="yearly">Yearly</HudSelectItem>
                        </HudSelectContent>
                      </HudSelect>
                      <FieldDescription>
                        Choose how often you want to be billed.
                      </FieldDescription>
                      {isInvalid && (
                        <FieldError errors={field.state.meta.errors} />
                      )}
                    </Field>
                  )
                }}
              />
              <FieldSeparator />
              <form.Field
                name="addons"
                mode="array"
                children={(field) => {
                  const isInvalid =
                    field.state.meta.isTouched && !field.state.meta.isValid
                  return (
                    <FieldSet data-invalid={isInvalid}>
                      <FieldLegend>Add-ons</FieldLegend>
                      <FieldDescription>
                        Select additional features you&apos;d like to include.
                      </FieldDescription>
                      <FieldGroup data-slot="checkbox-group">
                        {addons.map((addon) => (
                          <Field key={addon.id} orientation="horizontal">
                            <HudCheckbox
                              id={addon.id}
                              name={field.name}
                              aria-invalid={isInvalid}
                              checked={field.state.value.includes(addon.id)}
                              onCheckedChange={(checked) => {
                                if (checked) {
                                  field.pushValue(addon.id)
                                } else {
                                  const index = field.state.value.indexOf(
                                    addon.id
                                  )
                                  if (index > -1) {
                                    field.removeValue(index)
                                  }
                                }
                              }}
                            />
                            <FieldContent>
                              <FieldLabel htmlFor={addon.id}>
                                {addon.title}
                              </FieldLabel>
                              <FieldDescription>
                                {addon.description}
                              </FieldDescription>
                            </FieldContent>
                          </Field>
                        ))}
                      </FieldGroup>
                      {isInvalid && (
                        <FieldError errors={field.state.meta.errors} />
                      )}
                    </FieldSet>
                  )
                }}
              />
              <FieldSeparator />
              <form.Field
                name="teamSize"
                children={(field) => {
                  const isInvalid =
                    field.state.meta.isTouched && !field.state.meta.isValid
                  return (
                    <Field data-invalid={isInvalid}>
                      <FieldTitle>Team Size</FieldTitle>
                      <FieldDescription>
                        How many people will be using the subscription?
                      </FieldDescription>
                      <HudSlider
                        id={field.name}
                        name={field.name}
                        value={[field.state.value]}
                        onValueChange={(value) => field.handleChange(value[0])}
                        min={1}
                        max={50}
                        step={10}
                      />
                      {isInvalid && (
                        <FieldError errors={field.state.meta.errors} />
                      )}
                    </Field>
                  )
                }}
              />
              <FieldSeparator />
              <form.Field
                name="emailNotifications"
                children={(field) => {
                  const isInvalid =
                    field.state.meta.isTouched && !field.state.meta.isValid
                  return (
                    <Field orientation="horizontal">
                      <FieldContent>
                        <FieldLabel htmlFor={field.name}>
                          Email Notifications
                        </FieldLabel>
                        <FieldDescription>
                          Receive email updates about your subscription
                        </FieldDescription>
                      </FieldContent>
                      <HudSwitch
                        id={field.name}
                        name={field.name}
                        checked={field.state.value}
                        onCheckedChange={field.handleChange}
                      />
                      {isInvalid && (
                        <FieldError errors={field.state.meta.errors} />
                      )}
                    </Field>
                  )
                }}
              />
              <FieldSeparator />
              <form.Field
                name="startDate"
                children={(field) => {
                  const isInvalid =
                    field.state.meta.isTouched && !field.state.meta.isValid
                  return (
                    <Field data-invalid={isInvalid}>
                      <FieldLabel htmlFor={field.name}>Start Date</FieldLabel>
                      <HudPopover>
                        <HudPopoverTrigger asChild>
                          <HudButton
                            id={field.name}
                            variant="outline"
                            className="justify-start"
                          >
                            {field.state.value ? (
                              format(field.state.value, "PPP")
                            ) : (
                              <span>Pick a date</span>
                            )}
                          </HudButton>
                        </HudPopoverTrigger>
                        <HudPopoverContent className="w-auto p-0" align="start">
                          <HudCalendar
                            required
                            mode="single"
                            selected={field.state.value}
                            onSelect={field.handleChange}
                          />
                        </HudPopoverContent>
                      </HudPopover>
                      <FieldDescription>
                        Choose when your subscription should start
                      </FieldDescription>
                      {isInvalid && (
                        <FieldError errors={field.state.meta.errors} />
                      )}
                    </Field>
                  )
                }}
              />
              <FieldSeparator />
              <form.Field
                name="theme"
                children={(field) => {
                  const isInvalid =
                    field.state.meta.isTouched && !field.state.meta.isValid
                  return (
                    <Field data-invalid={isInvalid}>
                      <FieldTitle>Theme Preference</FieldTitle>
                      <HudToggleGroup
                        id={field.name}
                        type="single"
                        variant="outline"
                        value={field.state.value}
                        onValueChange={(value) =>
                          value && field.handleChange(value)
                        }
                        aria-invalid={isInvalid}
                      >
                        <HudToggleGroupItem value="light">Light</HudToggleGroupItem>
                        <HudToggleGroupItem value="dark">Dark</HudToggleGroupItem>
                        <HudToggleGroupItem value="system">System</HudToggleGroupItem>
                      </HudToggleGroup>
                      <FieldDescription>
                        Choose your preferred color theme
                      </FieldDescription>
                      {isInvalid && (
                        <FieldError errors={field.state.meta.errors} />
                      )}
                    </Field>
                  )
                }}
              />
              <FieldSeparator />
              <form.Field
                name="password"
                children={(field) => {
                  const isInvalid =
                    field.state.meta.isTouched && !field.state.meta.isValid
                  return (
                    <Field data-invalid={isInvalid}>
                      <FieldLabel htmlFor={field.name}>Password</FieldLabel>
                      <HudInput
                        id={field.name}
                        name={field.name}
                        type="password"
                        value={field.state.value}
                        onChange={(e) => field.handleChange(e.target.value)}
                        onBlur={field.handleBlur}
                        placeholder="Enter your password"
                        aria-invalid={isInvalid}
                      />
                      <FieldDescription>
                        Must contain uppercase, lowercase, number, and be 8+
                        characters
                      </FieldDescription>
                      {isInvalid && (
                        <FieldError errors={field.state.meta.errors} />
                      )}
                    </Field>
                  )
                }}
              />
              <FieldSeparator />
              <form.Field
                name="comments"
                children={(field) => {
                  const isInvalid =
                    field.state.meta.isTouched && !field.state.meta.isValid
                  return (
                    <Field data-invalid={isInvalid}>
                      <FieldLabel htmlFor={field.name}>
                        Additional Comments
                      </FieldLabel>
                      <HudTextarea
                        id={field.name}
                        name={field.name}
                        value={field.state.value}
                        onChange={(e) => field.handleChange(e.target.value)}
                        onBlur={field.handleBlur}
                        placeholder="Tell us more about your needs..."
                        rows={3}
                        aria-invalid={isInvalid}
                      />
                      <FieldDescription>
                        Share any additional requirements or feedback (10-240
                        characters)
                      </FieldDescription>
                      {isInvalid && (
                        <FieldError errors={field.state.meta.errors} />
                      )}
                    </Field>
                  )
                }}
              />
            </FieldGroup>
          </form>
        </HudCardContent>
        <HudCardFooter className="border-t">
          <Field orientation="horizontal" className="justify-end">
            <HudButton
              type="button"
              variant="outline"
              onClick={() => form.reset()}
            >
              Reset
            </HudButton>
            <HudButton type="submit" form="example-form">
              Submit
            </HudButton>
          </Field>
        </HudCardFooter>
      </HudCard>
      <HudDialog open={open} onOpenChange={setOpen}>
        <HudDialogContent>
          <HudDialogHeader>
            <HudDialogTitle>Submitted Values</HudDialogTitle>
            <HudDialogDescription>
              Here are the values you submitted.
            </HudDialogDescription>
          </HudDialogHeader>
          <pre className="overflow-x-auto rounded-md bg-black p-4 font-mono text-sm text-white">
            <code>{JSON.stringify(values, null, 2)}</code>
          </pre>
        </HudDialogContent>
      </HudDialog>
    </>
  )
}