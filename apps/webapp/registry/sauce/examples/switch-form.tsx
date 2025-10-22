"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { toast } from "sonner"
import { z } from "zod"

import { HudButton } from "@/registry/sauce/ui/hud-button"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
} from "@/registry/sauce/ui/hud-form"
import { HudSwitch } from "@/registry/sauce/ui/hud-switch"

const FormSchema = z.object({
  marketing_emails: z.boolean().default(false).optional(),
  security_emails: z.boolean(),
})

export default function SwitchForm() {
  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      security_emails: true,
    },
  })

  function onSubmit(data: z.infer<typeof FormSchema>) {
    toast("You submitted the following values", {
      description: (
        <pre className="mt-2 w-[320px] rounded-md bg-neutral-950 p-4">
          <code className="text-white">{JSON.stringify(data, null, 2)}</code>
        </pre>
      ),
    })
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="w-full space-y-6">
        <div>
          <h3 className="text-primary/90 mb-4 font-mono text-sm tracking-[-0.03em]">
            Email Notifications
          </h3>
          <div className="space-y-4">
            <FormField
              control={form.control}
              name="marketing_emails"
              render={({ field }) => (
                <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3 shadow-sm">
                  <div className="space-y-0.5">
                    <FormLabel className="text-primary/70 text-xs tracking-[-0.03em]">
                      Marketing emails
                    </FormLabel>
                    <FormDescription className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                      Receive emails about new products, features, and more.
                    </FormDescription>
                  </div>
                  <FormControl>
                    <HudSwitch
                      checked={field.value}
                      onCheckedChange={field.onChange}
                    />
                  </FormControl>
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="security_emails"
              render={({ field }) => (
                <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3 shadow-sm">
                  <div className="space-y-0.5">
                    <FormLabel className="text-primary/70 text-xs tracking-[-0.03em]">
                      Security emails
                    </FormLabel>
                    <FormDescription className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                      Receive emails about your account security.
                    </FormDescription>
                  </div>
                  <FormControl>
                    <HudSwitch
                      checked={field.value}
                      onCheckedChange={field.onChange}
                      disabled
                      aria-readonly
                    />
                  </FormControl>
                </FormItem>
              )}
            />
          </div>
        </div>
        <HudButton
          type="submit"
          variant="hologram"
          className="text-foreground-secondary border-border w-full border font-mono text-xs tracking-[-0.03em]"
        >
          Submit
        </HudButton>
      </form>
    </Form>
  )
}
