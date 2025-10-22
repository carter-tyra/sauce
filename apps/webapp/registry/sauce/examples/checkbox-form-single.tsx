"use client"

import Link from "next/link"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { toast } from "sonner"
import { z } from "zod"

import { HudButton } from "@/registry/sauce/ui/hud-button"
import { HudCheckbox } from "@/registry/sauce/ui/hud-checkbox"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
} from "@/registry/sauce/ui/hud-form"

const FormSchema = z.object({
  mobile: z.boolean().default(false).optional(),
})

export default function CheckboxReactHookFormSingle() {
  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      mobile: true,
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
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="flex flex-col items-start gap-4"
      >
        <FormField
          control={form.control}
          name="mobile"
          render={({ field }) => (
            <FormItem className="flex flex-row items-start gap-2 rounded-md border p-4 shadow-sm">
              <FormControl>
                <HudCheckbox
                  checked={field.value}
                  onCheckedChange={field.onChange}
                />
              </FormControl>
              <div className="space-y-1 leading-none">
                <FormLabel>
                  <span className="text-primary/90 font-mono text-sm tracking-[-0.03em]">
                    Use different settings for my mobile devices
                  </span>
                </FormLabel>
                <FormDescription className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                  You can manage your mobile notifications in the{" "}
                  <Link
                    href="/examples/forms"
                    className="text-primary/90 font-mono text-xs tracking-[-0.03em]"
                  >
                    mobile settings
                  </Link>{" "}
                  page.
                </FormDescription>
              </div>
            </FormItem>
          )}
        />
        <HudButton type="submit">Submit</HudButton>
      </form>
    </Form>
  )
}
