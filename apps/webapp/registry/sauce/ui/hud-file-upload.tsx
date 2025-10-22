"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { File, Upload, X } from "lucide-react"

import { cn } from "@/lib/utils"

const fileUploadVariants = cva(
  "relative font-mono border transition-all duration-300",
  {
    variants: {
      variant: {
        default: "bg-black/50 border-border text-white",
        active: "bg-black/70 border-border text-white",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export interface HudFileUploadProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange">,
    VariantProps<typeof fileUploadVariants> {
  accept?: string
  multiple?: boolean
  maxSize?: number
  onFilesChange?: (files: File[]) => void
  disabled?: boolean
}

const HudFileUpload = React.forwardRef<HTMLDivElement, HudFileUploadProps>(
  (
    {
      className,
      variant,
      accept,
      multiple,
      maxSize,
      onFilesChange,
      disabled,
      ...props
    },
    ref
  ) => {
    const [files, setFiles] = React.useState<File[]>([])
    const [isDragging, setIsDragging] = React.useState(false)
    const inputRef = React.useRef<HTMLInputElement>(null)

    const handleDragOver = (e: React.DragEvent) => {
      e.preventDefault()
      if (!disabled) setIsDragging(true)
    }

    const handleDragLeave = () => {
      setIsDragging(false)
    }

    const handleDrop = (e: React.DragEvent) => {
      e.preventDefault()
      setIsDragging(false)

      if (disabled) return

      const droppedFiles = Array.from(e.dataTransfer.files)
      handleFiles(droppedFiles)
    }

    const handleFiles = (newFiles: File[]) => {
      let validFiles = newFiles

      if (maxSize) {
        validFiles = validFiles.filter((file) => file.size <= maxSize)
      }

      if (!multiple && validFiles.length > 0) {
        validFiles = [validFiles[0]]
      }

      const updatedFiles = multiple ? [...files, ...validFiles] : validFiles
      setFiles(updatedFiles)
      onFilesChange?.(updatedFiles)
    }

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.files) {
        handleFiles(Array.from(e.target.files))
      }
    }

    const removeFile = (index: number) => {
      const updatedFiles = files.filter((_, i) => i !== index)
      setFiles(updatedFiles)
      onFilesChange?.(updatedFiles)
    }

    return (
      <div ref={ref} className={cn("space-y-3", className)} {...props}>
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => !disabled && inputRef.current?.click()}
          className={cn(
            fileUploadVariants({ variant: isDragging ? "active" : variant }),
            "hud-corners cursor-pointer p-8 hover:border-border",
            disabled && "cursor-not-allowed opacity-50"
          )}
        >
          <input
            ref={inputRef}
            type="file"
            accept={accept}
            multiple={multiple}
            onChange={handleInputChange}
            disabled={disabled}
            className="hidden"
          />

          <div className="flex flex-col items-center gap-3 text-center">
            <Upload className="size-8 text-foreground-secondary" />
            <div>
              <p className="text-sm font-bold text-foreground">
                {isDragging
                  ? "Drop files here"
                  : "Click to upload or drag and drop"}
              </p>
              <p className="mt-1 text-xs text-white/60">
                {accept || "Any file type"}{" "}
                {maxSize && `(max ${(maxSize / 1024 / 1024).toFixed(1)}MB)`}
              </p>
            </div>
          </div>
        </div>

        {files.length > 0 && (
          <div className="space-y-2">
            {files.map((file, index) => (
              <div
                key={index}
                className="hud-corners flex items-center gap-3 border border-border bg-black/50 p-3"
              >
                <File className="size-4 flex-shrink-0 text-foreground-secondary" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm text-foreground font-mono">{file.name}</p>
                  <p className="text-xs text-foreground-secondary font-mono">
                    {(file.size / 1024).toFixed(1)} KB
                  </p>
                </div>
                <button
                  onClick={() => removeFile(index)}
                  className="flex-shrink-0 text-white/60 transition-colors hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    )
  }
)
HudFileUpload.displayName = "HudFileUpload"

export { HudFileUpload, fileUploadVariants }
