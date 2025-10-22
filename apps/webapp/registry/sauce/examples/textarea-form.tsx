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
  FormMessage,
} from "@/registry/sauce/ui/hud-form"
import { HudTextarea } from "@/registry/sauce/ui/hud-textarea"

const FormSchema = z.object({
  bio: z
    .string()
    .min(10, {
      message: "Bio must be at least 10 characters.",
    })
    .max(160, {
      message: "Bio must not be longer than 30 characters.",
    }),
})

export default function TextareaForm() {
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
          name="bio"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-primary/90 font-mono text-xs uppercase">
                Bio
              </FormLabel>
              <FormControl>
                <HudTextarea
                  placeholder="Tell us a little bit about yourself"
                  className="text-foreground-secondary border-border placeholder:text-foreground-secondary resize-none border font-mono text-xs placeholder:text-xs"
                  {...field}
                />
              </FormControl>
              <FormDescription className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                You can{" "}
                <span className="text-primary/90 font-mono text-xs tracking-[-0.03em]">
                  @mention
                </span>{" "}
                other users and organizations.
              </FormDescription>
              <FormMessage className="font-mono text-xs tracking-[-0.03em]" />
            </FormItem>
          )}
        />
        <HudButton
          type="submit"
          variant="secondary"
          className="text-foreground-secondary border-border border font-mono text-xs uppercase"
        >
          Submit
        </HudButton>
      </form>
    </Form>
  )
}
