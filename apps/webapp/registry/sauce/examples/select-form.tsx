"use client"

import Link from "next/link"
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
  FormMessage,
} from "@/registry/sauce/ui/hud-form"
import {
  HudSelect,
  HudSelectContent,
  HudSelectItem,
  HudSelectTrigger,
  HudSelectValue,
} from "@/registry/sauce/ui/hud-select"

const FormSchema = z.object({
  email: z
    .string({
      required_error: "Please select an email to display.",
    })
    .email(),
})

export default function SelectForm() {
  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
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
      <form onSubmit={form.handleSubmit(onSubmit)} className="w-2/3 space-y-6">
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-primary/90 font-mono text-xs tracking-[-0.03em]">
                Email
              </FormLabel>
              <HudSelect
                onValueChange={field.onChange}
                defaultValue={field.value}
              >
                <FormControl>
                  <HudSelectTrigger className="text-foreground-secondary border-border border font-mono text-xs tracking-[-0.03em]">
                    <HudSelectValue
                      placeholder="Select a verified email to display"
                      className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
                    />
                  </HudSelectTrigger>
                </FormControl>
                <HudSelectContent>
                  <HudSelectItem
                    value="m@example.com"
                    className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
                  >
                    m@example.com
                  </HudSelectItem>
                  <HudSelectItem
                    value="m@google.com"
                    className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
                  >
                    m@google.com
                  </HudSelectItem>
                  <HudSelectItem
                    value="m@support.com"
                    className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
                  >
                    m@support.com
                  </HudSelectItem>
                </HudSelectContent>
              </HudSelect>
              <FormDescription className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                You can manage email addresses in your{" "}
                <Link href="/examples/forms">email settings</Link>.
              </FormDescription>
              <FormMessage className="font-mono text-xs tracking-[-0.03em]" />
            </FormItem>
          )}
        />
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
