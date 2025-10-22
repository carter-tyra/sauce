import { HudImageCropper } from "@/registry/sauce/ui/hud-image-cropper"

export default function ImageCropperDemo() {
  return (
    <HudImageCropper
      src="/placeholder.svg"
      aspectRatio={1}
      cropShape="rect"
      showGrid
      onCrop={(croppedImage) => console.log("Cropped:", croppedImage)}
    />
  )
}
