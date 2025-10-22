import {
  NativeSelect,
  NativeSelectOption,
} from "@/registry/sauce/ui/hud-native-select"

export default function HudNativeSelectDemo() {
  return (
    <NativeSelect defaultValue="">
      <NativeSelectOption value="" disabled>
        Select an option
      </NativeSelectOption>
      <NativeSelectOption value="option1">Option 1</NativeSelectOption>
      <NativeSelectOption value="option2">Option 2</NativeSelectOption>
      <NativeSelectOption value="option3">Option 3</NativeSelectOption>
    </NativeSelect>
  )
}
