import { HudInput } from "@/registry/sauce/ui/hud-input"

export function InputDemo() {
  return (
    <div className="flex flex-col flex-wrap gap-4 md:flex-row">
      <HudInput type="email" placeholder="Email" />
      <HudInput type="text" placeholder="Error" aria-invalid="true" />
      <HudInput type="password" placeholder="Password" />
      <HudInput type="number" placeholder="Number" />
      <HudInput type="file" placeholder="File" />
      <HudInput type="tel" placeholder="Tel" />
      <HudInput type="text" placeholder="Text" />
      <HudInput type="url" placeholder="URL" />
      <HudInput type="search" placeholder="Search" />
      <HudInput type="date" placeholder="Date" />
      <HudInput type="datetime-local" placeholder="Datetime Local" />
      <HudInput type="month" placeholder="Month" />
      <HudInput type="time" placeholder="Time" />
      <HudInput type="week" placeholder="Week" />
      <HudInput disabled placeholder="Disabled" />
    </div>
  )
}
