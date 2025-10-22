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
import {
  HudInputOTP,
  HudInputOTPGroup,
  HudInputOTPSlot,
} from "@/registry/sauce/ui/hud-input-otp"

const FormSchema = z.object({
  pin: z.string().min(6, {
    message: "Your one-time password must be 6 characters.",
  }),
})

export default function InputOTPForm() {
  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      pin: "",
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
      <form onSubmit={form.handleSubmit(onSubmit)} className="w-2/3 space-y-6">
        <FormField
          control={form.control}
          name="pin"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-primary/70 font-mono text-xs tracking-[-0.03em]">
                One-Time Password
              </FormLabel>
              <FormControl>
                <HudInputOTP maxLength={6} {...field}>
                  <HudInputOTPGroup>
                    <HudInputOTPSlot index={0} />
                    <HudInputOTPSlot index={1} />
                    <HudInputOTPSlot index={2} />
                    <HudInputOTPSlot index={3} />
                    <HudInputOTPSlot index={4} />
                    <HudInputOTPSlot index={5} />
                  </HudInputOTPGroup>
                </HudInputOTP>
              </FormControl>
              <FormDescription className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                Please enter the one-time password sent to your phone.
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
