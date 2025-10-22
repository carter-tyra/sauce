import {
    NativeSelect,
    NativeSelectOptGroup,
    NativeSelectOption,
  } from "@/registry/sauce/ui/hud-native-select"
  import {
    HudSelect,
    HudSelectContent,
    HudSelectGroup,
    HudSelectItem,
    HudSelectLabel,
    HudSelectTrigger,
    HudSelectValue,
  } from "@/registry/sauce/ui/hud-select"
  
  export function NativeSelectDemo() {
    return (
      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-3">
          <div className="text-muted-foreground text-sm font-medium">
            Basic Select
          </div>
          <div className="flex flex-col gap-4">
            <NativeSelect>
              <NativeSelectOption value="">Select a fruit</NativeSelectOption>
              <NativeSelectOption value="apple">Apple</NativeSelectOption>
              <NativeSelectOption value="banana">Banana</NativeSelectOption>
              <NativeSelectOption value="blueberry">Blueberry</NativeSelectOption>
              <NativeSelectOption value="grapes" disabled>
                Grapes
              </NativeSelectOption>
              <NativeSelectOption value="pineapple">Pineapple</NativeSelectOption>
            </NativeSelect>
            <HudSelect>
              <HudSelectTrigger>
                <HudSelectValue placeholder="Select a fruit" />
              </HudSelectTrigger>
              <HudSelectContent>
                <HudSelectItem value="apple">Apple</HudSelectItem>
                <HudSelectItem value="banana">Banana</HudSelectItem>
                <HudSelectItem value="blueberry">Blueberry</HudSelectItem>
                <HudSelectItem value="grapes" disabled>
                  Grapes
                </HudSelectItem>
                <HudSelectItem value="pineapple">Pineapple</HudSelectItem>
              </HudSelectContent>
            </HudSelect>
          </div>
        </div>
        <div className="flex flex-col gap-3">
          <div className="text-muted-foreground text-sm font-medium">
            With Groups
          </div>
          <div className="flex flex-col gap-4">
            <NativeSelect>
              <NativeSelectOption value="">Select a food</NativeSelectOption>
              <NativeSelectOptGroup label="Fruits">
                <NativeSelectOption value="apple">Apple</NativeSelectOption>
                <NativeSelectOption value="banana">Banana</NativeSelectOption>
                <NativeSelectOption value="blueberry">
                  Blueberry
                </NativeSelectOption>
              </NativeSelectOptGroup>
              <NativeSelectOptGroup label="Vegetables">
                <NativeSelectOption value="carrot">Carrot</NativeSelectOption>
                <NativeSelectOption value="broccoli">Broccoli</NativeSelectOption>
                <NativeSelectOption value="spinach">Spinach</NativeSelectOption>
              </NativeSelectOptGroup>
            </NativeSelect>
            <HudSelect>
              <HudSelectTrigger>
                <HudSelectValue placeholder="Select a food" />
              </HudSelectTrigger>
              <HudSelectContent>
                <HudSelectGroup>
                  <HudSelectLabel>Fruits</HudSelectLabel>
                  <HudSelectItem value="apple">Apple</HudSelectItem>
                  <HudSelectItem value="banana">Banana</HudSelectItem>
                  <HudSelectItem value="blueberry">Blueberry</HudSelectItem>
                </HudSelectGroup>
                <HudSelectGroup>
                  <HudSelectLabel>Vegetables</HudSelectLabel>
                  <HudSelectItem value="carrot">Carrot</HudSelectItem>
                  <HudSelectItem value="broccoli">Broccoli</HudSelectItem>
                  <HudSelectItem value="spinach">Spinach</HudSelectItem>
                </HudSelectGroup>
              </HudSelectContent>
            </HudSelect>
          </div>
        </div>
        <div className="flex flex-col gap-3">
          <div className="text-muted-foreground text-sm font-medium">
            Disabled State
          </div>
          <div className="flex flex-col gap-4">
            <NativeSelect disabled>
              <NativeSelectOption value="">Disabled</NativeSelectOption>
              <NativeSelectOption value="apple">Apple</NativeSelectOption>
              <NativeSelectOption value="banana">Banana</NativeSelectOption>
            </NativeSelect>
            <HudSelect disabled>
              <HudSelectTrigger>
                <HudSelectValue placeholder="Disabled" />
              </HudSelectTrigger>
              <HudSelectContent>
                <HudSelectItem value="apple">Apple</HudSelectItem>
                <HudSelectItem value="banana">Banana</HudSelectItem>
              </HudSelectContent>
            </HudSelect>
          </div>
        </div>
        <div className="flex flex-col gap-3">
          <div className="text-muted-foreground text-sm font-medium">
            Error State
          </div>
          <div className="flex flex-col gap-4">
            <NativeSelect aria-invalid="true">
              <NativeSelectOption value="">Error state</NativeSelectOption>
              <NativeSelectOption value="apple">Apple</NativeSelectOption>
              <NativeSelectOption value="banana">Banana</NativeSelectOption>
            </NativeSelect>
            <HudSelect>
              <HudSelectTrigger aria-invalid="true">
                <HudSelectValue placeholder="Error state" />
              </HudSelectTrigger>
              <HudSelectContent>
                <HudSelectItem value="apple">Apple</HudSelectItem>
                <HudSelectItem value="banana">Banana</HudSelectItem>
              </HudSelectContent>
            </HudSelect>
          </div>
        </div>
      </div>
    )
  }