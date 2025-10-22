"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { Check, ChevronsUpDown } from "lucide-react"
import { useForm } from "react-hook-form"
import { toast } from "sonner"
import { z } from "zod"

import { cn } from "@/lib/utils"
import { HudButton } from "@/registry/sauce/ui/hud-button"
import {
  HudCommand,
  HudCommandEmpty,
  HudCommandGroup,
  HudCommandInput,
  HudCommandItem,
  HudCommandList,
} from "@/registry/sauce/ui/hud-command"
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

const languages = [
  { label: "English", value: "en" },
  { label: "French", value: "fr" },
  { label: "German", value: "de" },
  { label: "Spanish", value: "es" },
  { label: "Portuguese", value: "pt" },
  { label: "Russian", value: "ru" },
  { label: "Japanese", value: "ja" },
  { label: "Korean", value: "ko" },
  { label: "Chinese", value: "zh" },
] as const

const FormSchema = z.object({
  language: z.string({
    required_error: "Please select a language.",
  }),
})

export default function ComboboxForm() {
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
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="language"
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel className="text-primary/90 font-mono text-sm tracking-[-0.03em] uppercase">
                Language
              </FormLabel>
              <HudPopover>
                <HudPopoverTrigger asChild>
                  <FormControl>
                    <HudButton
                      variant="outline"
                      role="combobox"
                      className={cn(
                        "text-foreground-secondary border-border w-[200px] justify-between border font-mono text-xs uppercase",
                        !field.value && "text-muted-foreground"
                      )}
                    >
                      {field.value
                        ? languages.find(
                            (language) => language.value === field.value
                          )?.label
                        : "HudSelect language"}
                      <ChevronsUpDown className="opacity-50" />
                    </HudButton>
                  </FormControl>
                </HudPopoverTrigger>
                <HudPopoverContent className="w-[200px] p-0">
                  <HudCommand>
                    <HudCommandInput
                      placeholder="Search framework..."
                      className="text-foreground-secondary h-9 font-mono text-xs uppercase"
                    />
                    <HudCommandList>
                      <HudCommandEmpty className="text-destructive font-mono text-xs uppercase">
                        No framework found.
                      </HudCommandEmpty>
                      <HudCommandGroup>
                        {languages.map((language) => (
                          <HudCommandItem
                            className="text-foreground-secondary font-mono text-xs"
                            value={language.label}
                            key={language.value}
                            onSelect={() => {
                              form.setValue("language", language.value)
                            }}
                          >
                            {language.label}
                            <Check
                              className={cn(
                                "ml-auto",
                                language.value === field.value
                                  ? "opacity-100"
                                  : "opacity-0"
                              )}
                            />
                          </HudCommandItem>
                        ))}
                      </HudCommandGroup>
                    </HudCommandList>
                  </HudCommand>
                </HudPopoverContent>
              </HudPopover>
              <FormDescription className="text-foreground-secondary font-mono text-xs">
                This is the language that will be used in the dashboard.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <HudButton
          type="submit"
          variant="outline"
          className="text-foreground-secondary border-border border bg-black/95 font-mono text-xs uppercase"
        >
          Submit
        </HudButton>
      </form>
    </Form>
  )
}
