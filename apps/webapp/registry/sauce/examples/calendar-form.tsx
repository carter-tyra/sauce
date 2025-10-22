"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { format } from "date-fns"
import { CalendarIcon } from "lucide-react"
import { useForm } from "react-hook-form"
import { toast } from "sonner"
import { z } from "zod"

import { cn } from "@/lib/utils"
import { HudButton } from "@/registry/sauce/ui/hud-button"
import { HudCalendar } from "@/registry/sauce/ui/hud-calendar"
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
  HudPopover,
  HudPopoverContent,
  HudPopoverTrigger,
} from "@/registry/sauce/ui/hud-popover"

const FormSchema = z.object({
  dob: z.date({
    required_error: "A date of birth is required.",
  }),
})

export default function CalendarForm() {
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
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <FormField
          control={form.control}
          name="dob"
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel className="text-primary/90 font-mono text-xs tracking-[-0.03em]">
                Date of birth
              </FormLabel>
              <HudPopover>
                <HudPopoverTrigger asChild>
                  <FormControl>
                    <HudButton
                      variant={"outline"}
                      className={cn(
                        "w-[240px] pl-3 text-left font-normal",
                        !field.value && "text-muted-foreground"
                      )}
                    >
                      {field.value ? (
                        format(field.value, "PPP")
                      ) : (
                        <span className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                          Pick a date
                        </span>
                      )}
                      <CalendarIcon className="text-foreground-secondary ml-auto h-4 w-4 opacity-50" />
                    </HudButton>
                  </FormControl>
                </HudPopoverTrigger>
                <HudPopoverContent
                  className="w-auto rounded-none p-0"
                  align="start"
                >
                  <HudCalendar
                    mode="single"
                    selected={field.value}
                    onSelect={field.onChange}
                    disabled={(date) =>
                      date > new Date() || date < new Date("1900-01-01")
                    }
                    captionLayout="dropdown"
                    className="rounded-none border font-mono text-xs tracking-[-0.03em] shadow-sm"
                  />
                </HudPopoverContent>
              </HudPopover>
              <FormDescription className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                Your date of birth is used to calculate your age.
              </FormDescription>
              <FormMessage className="font-mono text-xs tracking-[-0.03em]" />
            </FormItem>
          )}
        />
        <HudButton
          type="submit"
          variant="chamfered"
          className="border-border text-foreground-secondary border bg-black/95 font-mono text-xs tracking-[-0.03em] uppercase"
        >
          Submit
        </HudButton>
      </form>
    </Form>
  )
}
