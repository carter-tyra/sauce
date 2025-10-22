"use client"

import { useState } from "react"

import { HudBiometricScan } from "@/registry/sauce/ui/hud-biometric-scan"
import { HudButton } from "@/registry/sauce/ui/hud-button"

export default function BiometricScanDemo() {
  const [status, setStatus] = useState<
    "idle" | "scanning" | "success" | "error"
  >("idle")
  const [progress, setProgress] = useState(0)

  const startScan = () => {
    setStatus("scanning")
    setProgress(0)

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setStatus("success")
          setTimeout(() => setStatus("idle"), 2000)
          return 100
        }
        return prev + 2
      })
    }, 30)
  }

  return (
    <div className="flex flex-col items-center gap-6">
      <HudBiometricScan
        size={250}
        type="fingerprint"
        status={status}
        progress={progress}
      />
      <HudButton onClick={startScan} disabled={status === "scanning"}>
        {status === "idle"
          ? "Start Scan"
          : status === "scanning"
            ? "Scanning..."
            : status === "success"
              ? "Success!"
              : "Error"}
      </HudButton>
    </div>
  )
}
