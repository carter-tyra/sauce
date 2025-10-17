"use client"

import { useState } from "react"
  import { HudContainer } from "@/registry/sauce/ui/hud-container"
import { HudFileUpload } from "@/registry/sauce/ui/hud-file-upload"
import { HudCombobox, type HudComboboxOption } from "@/registry/sauce/ui/hud-combobox"
import { HudColorPicker } from "@/registry/sauce/ui/hud-color-picker"

const agentOptions: HudComboboxOption[] = [
  { value: "ghost-fire", label: "Ghost Fire" },
  { value: "shadow-hunter", label: "Shadow Hunter" },
  { value: "night-stalker", label: "Night Stalker" },
  { value: "crimson-whisper", label: "Crimson Whisper" },
  { value: "silent-blade", label: "Silent Blade" },
]

const missionOptions: HudComboboxOption[] = [
  { value: "recon", label: "Reconnaissance" },
  { value: "extraction", label: "Extraction" },
  { value: "infiltration", label: "Infiltration" },
  { value: "sabotage", label: "Sabotage" },
  { value: "classified", label: "Classified", disabled: true },
]

export default function AdvancedFormsPage() {
  const [selectedAgent, setSelectedAgent] = useState("")
  const [selectedMission, setSelectedMission] = useState("")
  const [selectedColor, setSelectedColor] = useState("#ffffff")
  const [files, setFiles] = useState<File[]>([])

  return (
    <div className="min-h-screen bg-black p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <HudContainer variant="panel" className="p-6">
          <h1 className="text-3xl font-bold text-white mb-2">Advanced Form Components</h1>
          <p className="text-white/60">File Upload, Combobox, and Color Picker components</p>
        </HudContainer>

        {/* File Upload */}
        <HudContainer variant="default" className="p-6 space-y-6">
          <h2 className="text-xl font-bold text-white mb-4">HudFileUpload</h2>

          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-bold text-white/80 mb-3">Single File Upload</h3>
              <HudFileUpload
                accept="image/*"
                maxSize={5 * 1024 * 1024}
                onFilesChange={(files) => console.log("[v0] Files:", files)}
              />
            </div>

            <div>
              <h3 className="text-sm font-bold text-white/80 mb-3">Multiple Files Upload</h3>
              <HudFileUpload multiple accept=".pdf,.doc,.docx" maxSize={10 * 1024 * 1024} onFilesChange={setFiles} />
              {files.length > 0 && <div className="mt-3 text-sm text-white/60">{files.length} file(s) selected</div>}
            </div>

            <div>
              <h3 className="text-sm font-bold text-white/80 mb-3">Disabled State</h3>
              <HudFileUpload disabled />
            </div>
          </div>
        </HudContainer>

        {/* Combobox */}
        <HudContainer variant="default" className="p-6 space-y-6">
          <h2 className="text-xl font-bold text-white mb-4">HudCombobox</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-sm font-bold text-white/80 mb-3">Select Agent</h3>
              <HudCombobox
                options={agentOptions}
                value={selectedAgent}
                onValueChange={setSelectedAgent}
                placeholder="Choose an agent..."
                searchPlaceholder="Search agents..."
              />
              {selectedAgent && (
                <div className="mt-3 text-sm text-white/60">
                  Selected: {agentOptions.find((a) => a.value === selectedAgent)?.label}
                </div>
              )}
            </div>

            <div>
              <h3 className="text-sm font-bold text-white/80 mb-3">Select Mission Type</h3>
              <HudCombobox
                options={missionOptions}
                value={selectedMission}
                onValueChange={setSelectedMission}
                placeholder="Choose mission type..."
              />
              {selectedMission && (
                <div className="mt-3 text-sm text-white/60">
                  Selected: {missionOptions.find((m) => m.value === selectedMission)?.label}
                </div>
              )}
            </div>

            <div>
              <h3 className="text-sm font-bold text-white/80 mb-3">Disabled State</h3>
              <HudCombobox options={agentOptions} placeholder="Disabled combobox" disabled />
            </div>
          </div>
        </HudContainer>

        {/* Color Picker */}
        <HudContainer variant="default" className="p-6 space-y-6">
          <h2 className="text-xl font-bold text-white mb-4">HudColorPicker</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-sm font-bold text-white/80 mb-3">Monochrome Palette</h3>
              <HudColorPicker value={selectedColor} onValueChange={setSelectedColor} />
            </div>

            <div>
              <h3 className="text-sm font-bold text-white/80 mb-3">Preview</h3>
              <div
                className="w-full h-64 border-2 border-white/30 hud-corners flex items-center justify-center"
                style={{ backgroundColor: selectedColor }}
              >
                <div
                  className={cn(
                    "text-2xl font-bold",
                    selectedColor === "#000000" || selectedColor === "#0a0a0a" || selectedColor === "#171717"
                      ? "text-white"
                      : "text-black",
                  )}
                >
                  {selectedColor.toUpperCase()}
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-bold text-white/80 mb-3">Disabled State</h3>
              <HudColorPicker disabled />
            </div>
          </div>
        </HudContainer>
      </div>
    </div>
  )
}

function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(" ")
}
