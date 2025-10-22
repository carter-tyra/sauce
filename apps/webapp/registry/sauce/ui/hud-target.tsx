import * as React from "react"

function HudTarget({
  className,
  width = 15,
  height = 15,
  ...props
}: React.SVGProps<SVGSVGElement> & {
  className?: string
  width?: number
  height?: number
} & React.RefAttributes<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      overflow="visible"
      viewBox="0 0 15 15"
      className={className}
      {...props}
    >
      <path fill="currentColor" d="M7 0h1v4H7z" />
      <rect width="3" height="3" x="6" y="6" fill="currentColor" rx="1.5" />
      <path fill="currentColor" d="M0 7h4v1H0zM11 7h4v1h-4zM7 11h1v4H7z" />
    </svg>
  )
}

HudTarget.displayName = "HudTarget"

export { HudTarget }
