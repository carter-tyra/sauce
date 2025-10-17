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
              <FormLabel>Language</FormLabel>
              <HudPopover>
                <HudPopoverTrigger asChild>
                  <FormControl>
                    <HudButton
                      variant="outline"
                      role="combobox"
                      className={cn(
                        "w-[200px] justify-between",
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
                      className="h-9"
                    />
                    <HudCommandList>
                      <HudCommandEmpty>No framework found.</HudCommandEmpty>
                      <HudCommandGroup>
                        {languages.map((language) => (
                          <HudCommandItem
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
              <FormDescription>
                This is the language that will be used in the dashboard.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <HudButton type="submit">Submit</HudButton>
      </form>
    </Form>
  )
}
