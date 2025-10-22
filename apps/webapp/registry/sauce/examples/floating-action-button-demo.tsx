"use client"

import { Edit, Plus, Share2, Trash2, Upload } from "lucide-react"

import { HudFloatingActionButton } from "@/registry/sauce/ui/hud-floating-action-button"

export default function FloatingActionButtonDemo() {
  return (
    <div className="border-border bg-background/50 relative h-[400px] w-full rounded-lg border">
      <HudFloatingActionButton
        icon={<Plus className="h-5 w-5" />}
        position="bottom-right"
        actions={[
          {
            icon: <Upload className="h-5 w-5" />,
            label: "Upload",
            onClick: () => console.log("Upload clicked"),
          },
          {
            icon: <Edit className="h-5 w-5" />,
            label: "Edit",
            onClick: () => console.log("Edit clicked"),
          },
          {
            icon: <Share2 className="h-5 w-5" />,
            label: "Share",
            onClick: () => console.log("Share clicked"),
          },
          {
            icon: <Trash2 className="h-5 w-5" />,
            label: "Delete",
            onClick: () => console.log("Delete clicked"),
          },
        ]}
      />
    </div>
  )
}
