"use client"

import { useState } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { format } from "date-fns"
import { Controller, useForm } from "react-hook-form"
import z from "zod"

import { HudButton } from "@/registry/sauce/ui/hud-button"
import { HudSlider } from "@/registry/sauce/ui/hud-slider"
import { HudCalendar } from "@/registry/sauce/ui/hud-calendar"
import { HudPopover, HudPopoverTrigger, HudPopoverContent} from "@/registry/sauce/ui/hud-popover"
import { HudToggleGroup, HudToggleGroupItem } from "@/registry/sauce/ui/hud-toggle-group"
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
import { HudSwitch } from "@/registry/sauce/ui/hud-switch"
import { HudTextarea } from "@/registry/sauce/ui/hud-textarea"
import { addons, exampleFormSchema } from "@/app/(internal)/sink/(pages)/schema"

export function ExampleForm() {
  const [values, setValues] = useState<z.infer<typeof exampleFormSchema>>()
  const [open, setOpen] = useState(false)
  const form = useForm<z.infer<typeof exampleFormSchema>>({
    resolver: zodResolver(exampleFormSchema),
    mode: "onChange",
    defaultValues: {
      name: "",
      email: "",
      plan: "basic" as const,
      billingPeriod: "",
      addons: ["analytics"],
      emailNotifications: false,
      teamSize: 1,
      comments: "",
      startDate: new Date(),
      theme: "system",
      password: "",
    },
  })

  function onSubmit(data: z.infer<typeof exampleFormSchema>) {
    setValues(data)
    setOpen(true)
  }

  return (
    <>
      <HudCard className="w-full max-w-sm">
        <HudCardHeader className="border-b">
          <HudCardTitle>React Hook Form</HudCardTitle>
          <HudCardDescription>
            This form uses React Hook Form with Zod validation.
          </HudCardDescription>
        </HudCardHeader>
        <HudCardContent>
          <form id="subscription-form" onSubmit={form.handleSubmit(onSubmit)}>
            <FieldGroup>
              <Controller
                name="name"
                control={form.control}
                render={({ field, fieldState }) => {
                  const isInvalid = fieldState.invalid
                  return (
                    <Field data-invalid={isInvalid}>
                      <FieldLabel htmlFor={field.name}>Name</FieldLabel>
                      <HudInput
                        {...field}
                        id={field.name}
                        aria-invalid={isInvalid}
                        autoComplete="off"
                      />
                      <FieldDescription>Enter your name</FieldDescription>
                      {isInvalid && <FieldError errors={[fieldState.error]} />}
                    </Field>
                  )
                }}
              />
              <Controller
                name="email"
                control={form.control}
                render={({ field, fieldState }) => {
                  const isInvalid = fieldState.invalid
                  return (
                    <Field data-invalid={isInvalid}>
                      <FieldLabel htmlFor={field.name}>Email</FieldLabel>
                      <HudInput
                        {...field}
                        type="email"
                        id={field.name}
                        aria-invalid={isInvalid}
                        autoComplete="off"
                      />
                      <FieldDescription>
                        Enter your email address
                      </FieldDescription>
                      {isInvalid && <FieldError errors={[fieldState.error]} />}
                    </Field>
                  )
                }}
              />
              <FieldSeparator />
              <Controller
                name="plan"
                control={form.control}
                render={({ field, fieldState }) => {
                  const isInvalid = fieldState.invalid
                  return (
                    <FieldSet data-invalid={isInvalid}>
                      <FieldLegend>Subscription Plan</FieldLegend>
                      <FieldDescription>
                        Choose your subscription plan.
                      </FieldDescription>
                      <HudRadioGroup
                        name={field.name}
                        value={field.value}
                        onValueChange={field.onChange}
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
                      {isInvalid && <FieldError errors={[fieldState.error]} />}
                    </FieldSet>
                  )
                }}
              />
              <FieldSeparator />
              <Controller
                name="billingPeriod"
                control={form.control}
                render={({ field, fieldState }) => {
                  const isInvalid = fieldState.invalid
                  return (
                    <Field data-invalid={isInvalid}>
                      <FieldLabel htmlFor={field.name}>
                        Billing Period
                      </FieldLabel>
                      <HudSelect
                        name={field.name}
                        value={field.value}
                        onValueChange={field.onChange}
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
                      {isInvalid && <FieldError errors={[fieldState.error]} />}
                    </Field>
                  )
                }}
              />
              <FieldSeparator />
              <Controller
                name="addons"
                control={form.control}
                render={({ field, fieldState }) => {
                  const isInvalid = fieldState.invalid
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
                              checked={field.value.includes(addon.id)}
                              onCheckedChange={(checked) => {
                                const newValue = checked
                                  ? [...field.value, addon.id]
                                  : field.value.filter(
                                      (value) => value !== addon.id
                                    )
                                field.onChange(newValue)
                                field.onBlur()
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
                      {isInvalid && <FieldError errors={[fieldState.error]} />}
                    </FieldSet>
                  )
                }}
              />
              <FieldSeparator />
              <Controller
                name="teamSize"
                control={form.control}
                render={({ field, fieldState }) => {
                  const isInvalid = fieldState.invalid
                  return (
                    <Field data-invalid={isInvalid}>
                      <FieldTitle>Team Size</FieldTitle>
                      <FieldDescription>
                        How many people will be using the subscription?
                      </FieldDescription>
                      <HudSlider
                        id={field.name}
                        name={field.name}
                        value={[field.value]}
                        onValueChange={field.onChange}
                        min={1}
                        max={50}
                        step={1}
                        aria-invalid={isInvalid}
                      />
                      {isInvalid && <FieldError errors={[fieldState.error]} />}
                    </Field>
                  )
                }}
              />
              <FieldSeparator />
              <Controller
                name="emailNotifications"
                control={form.control}
                render={({ field, fieldState }) => {
                  const isInvalid = fieldState.invalid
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
                        checked={field.value}
                        onCheckedChange={field.onChange}
                        aria-invalid={isInvalid}
                      />
                      {isInvalid && <FieldError errors={[fieldState.error]} />}
                    </Field>
                  )
                }}
              />
              <FieldSeparator />
              <Controller
                name="startDate"
                control={form.control}
                render={({ field, fieldState }) => {
                  const isInvalid = fieldState.invalid
                  return (
                    <Field data-invalid={isInvalid}>
                      <FieldLabel htmlFor={field.name}>Start Date</FieldLabel>
                      <HudPopover>
                        <HudPopoverTrigger asChild>
                          <HudButton
                            id={field.name}
                            variant="outline"
                            className="justify-start"
                            aria-invalid={isInvalid}
                          >
                            {field.value ? (
                              format(field.value, "PPP")
                            ) : (
                              <span>Pick a date</span>
                            )}
                          </HudButton>
                        </HudPopoverTrigger>
                        <HudPopoverContent className="w-auto p-0" align="start">
                          <HudCalendar
                            required
                            mode="single"
                            selected={field.value}
                            onSelect={field.onChange}
                          />
                        </HudPopoverContent>
                      </HudPopover>
                      <FieldDescription>
                        Choose when your subscription should start
                      </FieldDescription>
                      {isInvalid && <FieldError errors={[fieldState.error]} />}
                    </Field>
                  )
                }}
              />
              <FieldSeparator />
              <Controller
                name="theme"
                control={form.control}
                render={({ field, fieldState }) => {
                  const isInvalid = fieldState.invalid
                  return (
                    <Field data-invalid={isInvalid}>
                      <FieldTitle>Theme Preference</FieldTitle>
                      <HudToggleGroup
                        type="single"
                        variant="outline"
                        value={field.value}
                        onValueChange={(value) =>
                          value && field.onChange(value)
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
                      {isInvalid && <FieldError errors={[fieldState.error]} />}
                    </Field>
                  )
                }}
              />
              <FieldSeparator />
              <Controller
                name="password"
                control={form.control}
                render={({ field, fieldState }) => {
                  const isInvalid = fieldState.invalid
                  return (
                    <Field data-invalid={isInvalid}>
                      <FieldLabel htmlFor={field.name}>Password</FieldLabel>
                      <HudInput
                        {...field}
                        type="password"
                        placeholder="Enter your password"
                        id={field.name}
                        aria-invalid={isInvalid}
                      />
                      <FieldDescription>
                        Must contain uppercase, lowercase, number, and be 8+
                        characters
                      </FieldDescription>
                      {isInvalid && <FieldError errors={[fieldState.error]} />}
                    </Field>
                  )
                }}
              />
              <FieldSeparator />
              <Controller
                name="comments"
                control={form.control}
                render={({ field, fieldState }) => {
                  const isInvalid = fieldState.invalid
                  return (
                    <Field data-invalid={isInvalid}>
                      <FieldLabel htmlFor={field.name}>
                        Additional Comments
                      </FieldLabel>
                      <HudTextarea
                        {...field}
                        id={field.name}
                        placeholder="Tell us more about your needs..."
                        rows={3}
                        aria-invalid={isInvalid}
                      />
                      <FieldDescription>
                        Share any additional requirements or feedback (10-240
                        characters)
                      </FieldDescription>
                      {isInvalid && <FieldError errors={[fieldState.error]} />}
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
            <HudButton type="submit" form="subscription-form">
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