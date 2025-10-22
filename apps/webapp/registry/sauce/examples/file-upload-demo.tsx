"use client"

import { HudFileUpload } from "@/registry/sauce/ui/hud-file-upload"

export default function FileUploadDemo() {
  return (
    <div className="flex flex-col gap-4">
      <HudFileUpload
        accept="image/*"
        multiple
        maxSize={5 * 1024 * 1024}
        onFilesChange={(files) => console.log("Files:", files)}
      />
      <HudFileUpload
        accept=".pdf,.doc,.docx"
        variant="default"
        onFilesChange={(files) => console.log("Documents:", files)}
        className="border border-dotted border-border"
      />
    </div>
  )
}
