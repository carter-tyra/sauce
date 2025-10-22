import { HudCard, HudCardContent, HudCardHeader, HudCardTitle, HudCardDescription } from "@/registry/sauce/ui/hud-card"
import { HudBadge } from "@/registry/sauce/ui/hud-badge"
import Link from "next/link"

const components = [
  {
    name: "HudButton",
    category: "Primitives",
    description: "Interactive button with HUD styling, multiple variants, and corner bracket options",
    features: ["6 variants", "3 sizes", "Corner brackets", "Icon support"],
  },
  {
    name: "HudCard",
    category: "Primitives",
    description: "Container component with optional grid background and scanline effects",
    features: ["Corner brackets", "Grid overlay", "Scanline effect", "Composable parts"],
  },
  {
    name: "HudBadge",
    category: "Primitives",
    description: "Status indicators and labels with monochromatic styling",
    features: ["7 variants", "Status colors", "Uppercase text", "Compact design"],
  },
  {
    name: "HudContainer",
    category: "Primitives",
    description: "Flexible container with 12 HUD frame variants and customizable styling",
    features: ["12 variants", "Corner effects", "Glow option", "Label support"],
  },
  {
    name: "HudInput",
    category: "Forms",
    description: "Text input field with labels, error states, and HUD styling",
    features: ["Label support", "Error states", "Corner brackets", "Glow effect"],
  },
  {
    name: "HudTextarea",
    category: "Forms",
    description: "Multi-line text input with auto-resize and HUD styling",
    features: ["Auto-resize", "Label support", "Error states", "Scanline effect"],
  },
  {
    name: "HudSelect",
    category: "Forms",
    description: "Dropdown select with custom arrow and HUD styling",
    features: ["Custom arrow", "Label support", "Error states", "Corner brackets"],
  },
  {
    name: "HudCheckbox",
    category: "Forms",
    description: "Square checkbox with checkmark and HUD styling",
    features: ["Custom checkmark", "Label support", "Glow effect", "Animated"],
  },
  {
    name: "HudRadio",
    category: "Forms",
    description: "Square radio button with inner square indicator",
    features: ["Custom indicator", "Label support", "Glow effect", "Animated"],
  },
  {
    name: "HudSwitch",
    category: "Forms",
    description: "Toggle switch with sliding indicator and HUD styling",
    features: ["Sliding animation", "Label support", "Glow effect", "Smooth transition"],
  },
  {
    name: "HudSlider",
    category: "Forms",
    description: "Range slider with value display and HUD styling",
    features: ["Value display", "Label support", "Glow effect", "Custom thumb"],
  },
  {
    name: "HudNavbar",
    category: "Navigation",
    description: "Top navigation bar with logo, items, and action buttons",
    features: ["Logo support", "Active states", "Action area", "Responsive"],
  },
  {
    name: "HudSidebar",
    category: "Navigation",
    description: "Collapsible sidebar with icons and labels",
    features: ["Collapsible", "Icon support", "Active states", "Header/footer"],
  },
  {
    name: "HudDock",
    category: "Navigation",
    description: "Floating icon dock for bottom, left, or right positioning",
    features: ["3 positions", "Icon buttons", "Active states", "Glow effect"],
  },
  {
    name: "HudBreadcrumb",
    category: "Navigation",
    description: "Navigation breadcrumb with custom separators",
    features: ["Custom separator", "Link support", "Uppercase text", "Compact"],
  },
  {
    name: "HudTabs",
    category: "Navigation",
    description: "Tabbed interface with content panels and HUD styling",
    features: ["Active states", "Corner brackets", "Glow effect", "Animated"],
  },
  {
    name: "HudReticle",
    category: "HUD Elements",
    description: "Targeting and focus indicators with multiple styles",
    features: ["4 variants", "Animated option", "Customizable size", "SVG-based"],
  },
  {
    name: "HudGrid",
    category: "HUD Elements",
    description: "Coordinate grid system for tactical displays",
    features: ["Customizable size", "Coordinate labels", "Major/minor lines", "SVG rendering"],
  },
  {
    name: "HudScanner",
    category: "HUD Elements",
    description: "Radar-style scanning visualization with target detection",
    features: ["Animated scan", "Target markers", "Customizable speed", "Labels support"],
  },
  {
    name: "HudGlobe",
    category: "HUD Elements",
    description: "Wireframe world globe with latitude/longitude grid and animated markers",
    features: ["Animated rotation", "Target markers", "Grid overlay", "Continent outlines"],
  },
  {
    name: "HudRegionMap",
    category: "HUD Elements",
    description: "Regional map visualization for USA, Africa, Europe, and Asia with markers",
    features: ["4 regions", "Animated markers", "Grid background", "Customizable size"],
  },
  {
    name: "HudProgress",
    category: "Data Visualization",
    description: "Progress bars with value display and multiple visual styles",
    features: ["3 variants", "Value display", "Label support", "Smooth animation"],
  },
  {
    name: "HudMeter",
    category: "Data Visualization",
    description: "Data meters in horizontal, vertical, and circular layouts",
    features: ["3 orientations", "Segmented display", "Unit labels", "Status colors"],
  },
  {
    name: "HudWaveform",
    category: "Data Visualization",
    description: "Audio-style waveform visualization with animation",
    features: ["Animated bars", "Custom data", "Height control", "Real-time updates"],
  },
  {
    name: "HudWireframe",
    category: "Data Visualization",
    description: "3D wireframe geometric shapes with rotation animation",
    features: ["4 variants", "Animated rotation", "SVG-based", "Customizable size"],
  },
  {
    name: "HudTimeline",
    category: "Data Visualization",
    description: "Event timeline with intensity-based bar visualization",
    features: ["Date labels", "Intensity levels", "Compact design", "Responsive"],
  },
  {
    name: "HudRiskMatrix",
    category: "Data Visualization",
    description: "Risk level visualization with counts and dot matrix indicators",
    features: ["3 risk levels", "Dot matrix", "Color coding", "Count display"],
  },
  {
    name: "HudLineChart",
    category: "Charts",
    description: "Time series line chart with HUD styling and glow effects",
    features: ["Multi-series", "Glow effect", "Grid overlay", "Customizable"],
  },
  {
    name: "HudBarChart",
    category: "Charts",
    description: "Categorical bar chart with vertical and horizontal orientations",
    features: ["2 orientations", "Multi-series", "Glow effect", "Animated"],
  },
  {
    name: "HudAreaChart",
    category: "Charts",
    description: "Filled area chart with stacking support and smooth curves",
    features: ["Stacked mode", "Multi-series", "Glow effect", "Smooth curves"],
  },
  {
    name: "HudRadarChart",
    category: "Charts",
    description: "Circular radar chart for multi-dimensional data comparison",
    features: ["Multi-series", "Polar grid", "Glow effect", "Crosshair"],
  },
  {
    name: "HudRadialChart",
    category: "Charts",
    description: "Radial bar chart for circular progress and comparison displays",
    features: ["Center value", "Custom angles", "Glow effect", "Animated"],
  },
  {
    name: "HudCompositeChart",
    category: "Charts",
    description: "Combined chart supporting lines, bars, and areas in a single visualization",
    features: ["Multi-type", "Mixed series", "Glow effect", "Flexible"],
  },
  {
    name: "HudStatCard",
    category: "Widgets",
    description: "Metric display card with value, change indicator, and icon",
    features: ["Change indicator", "Icon support", "Trend arrows", "Glow effect"],
  },
  {
    name: "HudGauge",
    category: "Widgets",
    description: "Circular progress gauge in three sizes",
    features: ["3 sizes", "Percentage display", "Label support", "Glow effect"],
  },
  {
    name: "HudSparkline",
    category: "Widgets",
    description: "Mini line chart with trend indicators",
    features: ["Trend arrows", "Value display", "Label support", "Color coding"],
  },
  {
    name: "HudHeatmap",
    category: "Widgets",
    description: "2D data grid with intensity-based coloring",
    features: ["Axis labels", "Hover tooltips", "Value display", "Responsive"],
  },
  {
    name: "HudTerminal",
    category: "Interactive",
    description: "Command-line interface with input, output, and timestamps",
    features: ["Command history", "Timestamps", "Color coding", "Scanline effect"],
  },
  {
    name: "HudDataPanel",
    category: "Interactive",
    description: "Organized data display with status indicators",
    features: ["Multi-column", "Status colors", "Unit labels", "Compact mode"],
  },
  {
    name: "HudCommandPanel",
    category: "Interactive",
    description: "Grid of action buttons with icons and descriptions",
    features: ["Icon support", "Descriptions", "Variants", "Callback handling"],
  },
  {
    name: "HudStatusBar",
    category: "Interactive",
    description: "Compact status information display bar",
    features: ["Multiple items", "Status colors", "Icon support", "Top/bottom position"],
  },
  {
    name: "HudChatMessage",
    category: "Chat",
    description: "Chat message bubble with role-based styling and avatar",
    features: ["3 roles", "Avatar support", "Timestamp", "Corner brackets"],
  },
  {
    name: "HudChatInput",
    category: "Chat",
    description: "Auto-resizing chat input with send button",
    features: ["Auto-resize", "Send button", "Loading state", "Keyboard shortcuts"],
  },
  {
    name: "HudChatInterface",
    category: "Chat",
    description: "Complete chat UI with messages, input, and header",
    features: ["Auto-scroll", "Header support", "Loading state", "Scanline effect"],
  },
  {
    name: "HudModal",
    category: "UI Elements",
    description: "Dialog modal with header, content, and footer",
    features: ["Backdrop", "Close button", "Footer support", "Animated"],
  },
  {
    name: "HudTooltip",
    category: "UI Elements",
    description: "Hover tooltip with four position options",
    features: ["4 positions", "Corner brackets", "Animated", "Compact"],
  },
  {
    name: "HudDropdown",
    category: "UI Elements",
    description: "Dropdown menu with icons and disabled states",
    features: ["Icon support", "Disabled items", "Click outside", "Animated"],
  },
  {
    name: "HudAccordion",
    category: "UI Elements",
    description: "Collapsible sections with single or multiple open items",
    features: ["Multi-open", "Animated", "Corner brackets", "Expandable"],
  },
  {
    name: "HudTable",
    category: "UI Elements",
    description: "Data table with striped rows and hover effects",
    features: ["Striped rows", "Hover effect", "Responsive", "Corner brackets"],
  },
  {
    name: "HudAvatar",
    category: "UI Elements",
    description: "Profile avatar with sizes and status indicators",
    features: ["4 sizes", "Status indicator", "Fallback text", "Glow effect"],
  },
]

const categories = [
  "Primitives",
  "Forms",
  "Navigation",
  "HUD Elements",
  "Charts",
  "Data Visualization",
  "Widgets",
  "Chat",
  "UI Elements",
  "Interactive",
]

export default function RegistryPage() {
  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="space-y-4 border-b border-border pb-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 border-2 border-foreground flex items-center justify-center">
              <span className="text-2xl font-bold font-mono">S</span>
            </div>
            <div>
              <h1 className="text-4xl font-bold font-mono uppercase tracking-wider">SauceUI Registry</h1>
              <p className="text-muted-foreground font-sans">Complete component documentation and reference</p>
            </div>
          </div>
          <div className="flex gap-2">
            <HudBadge variant="default">50+ Components</HudBadge>
            <HudBadge variant="outline">6 Example Blocks</HudBadge>
            <HudBadge variant="outline">Fully Typed</HudBadge>
          </div>
        </div>

        {/* Quick Links */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Link href="/">
            <HudCard className="cursor-pointer hover:border-foreground transition-colors">
              <HudCardHeader>
                <HudCardTitle>Component Showcase</HudCardTitle>
                <HudCardDescription>View all components with live examples</HudCardDescription>
              </HudCardHeader>
            </HudCard>
          </Link>

          <Link href="/charts">
            <HudCard className="cursor-pointer hover:border-foreground transition-colors">
              <HudCardHeader>
                <HudCardTitle>Chart Components</HudCardTitle>
                <HudCardDescription>HUD-styled data visualization charts</HudCardDescription>
              </HudCardHeader>
            </HudCard>
          </Link>

          <Link href="/blocks">
            <HudCard className="cursor-pointer hover:border-foreground transition-colors">
              <HudCardHeader>
                <HudCardTitle>Example Blocks</HudCardTitle>
                <HudCardDescription>Complete composed examples and use cases</HudCardDescription>
              </HudCardHeader>
            </HudCard>
          </Link>

          <Link href="/forms">
            <HudCard className="cursor-pointer hover:border-foreground transition-colors">
              <HudCardHeader>
                <HudCardTitle>Form Components</HudCardTitle>
                <HudCardDescription>Input fields and form elements</HudCardDescription>
              </HudCardHeader>
            </HudCard>
          </Link>

          <Link href="/navigation">
            <HudCard className="cursor-pointer hover:border-foreground transition-colors">
              <HudCardHeader>
                <HudCardTitle>Navigation</HudCardTitle>
                <HudCardDescription>Navbars, sidebars, and navigation elements</HudCardDescription>
              </HudCardHeader>
            </HudCard>
          </Link>

          <Link href="/widgets">
            <HudCard className="cursor-pointer hover:border-foreground transition-colors">
              <HudCardHeader>
                <HudCardTitle>Data Widgets</HudCardTitle>
                <HudCardDescription>Stat cards, gauges, and sparklines</HudCardDescription>
              </HudCardHeader>
            </HudCard>
          </Link>

          <Link href="/chat">
            <HudCard className="cursor-pointer hover:border-foreground transition-colors">
              <HudCardHeader>
                <HudCardTitle>Chat Interface</HudCardTitle>
                <HudCardDescription>AI chat components and interfaces</HudCardDescription>
              </HudCardHeader>
            </HudCard>
          </Link>

          <Link href="/elements">
            <HudCard className="cursor-pointer hover:border-foreground transition-colors">
              <HudCardHeader>
                <HudCardTitle>UI Elements</HudCardTitle>
                <HudCardDescription>Modals, tooltips, dropdowns, accordions, tables, and avatars</HudCardDescription>
              </HudCardHeader>
            </HudCard>
          </Link>
        </div>

        {/* Component Categories */}
        {categories.map((category) => (
          <section key={category} className="space-y-4">
            <div>
              <h2 className="text-2xl font-mono font-bold uppercase tracking-wider">{category}</h2>
              <p className="text-sm text-muted-foreground font-sans mt-1">
                {category === "Primitives" && "Core building blocks for HUD interfaces"}
                {category === "Forms" && "Input fields, selects, checkboxes, and form controls"}
                {category === "Navigation" && "Navigation bars, sidebars, docks, and breadcrumbs"}
                {category === "HUD Elements" && "Specialized HUD-specific components"}
                {category === "Charts" && "Headless, customizable chart components with HUD aesthetics"}
                {category === "Data Visualization" && "Meters, waveforms, and data display components"}
                {category === "Widgets" && "Stat cards, gauges, sparklines, and heatmaps"}
                {category === "Chat" && "AI chat messages, input, and complete interfaces"}
                {category === "UI Elements" && "Modals, tooltips, dropdowns, accordions, tables, and avatars"}
                {category === "Interactive" && "Advanced interactive and composed components"}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {components
                .filter((c) => c.category === category)
                .map((component) => (
                  <HudCard key={component.name}>
                    <HudCardHeader>
                      <HudCardTitle className="text-foreground-secondary font-mono tracking-[-0.03em] text-sm">{component.name}</HudCardTitle>
                      <HudCardDescription className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs">{component.description}</HudCardDescription>
                    </HudCardHeader>
                    <HudCardContent>
                      <div className="flex flex-wrap gap-2">
                        {component.features.map((feature) => (
                          <HudBadge key={feature} variant="outline" className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs">
                            {feature}
                          </HudBadge>
                        ))}
                      </div>
                    </HudCardContent>
                  </HudCard>
                ))}
            </div>
          </section>
        ))}

        {/* Design Principles */}
        <HudCard>
          <HudCardHeader>
            <HudCardTitle className="text-foreground-secondary font-mono tracking-[-0.03em] text-sm">Design Principles</HudCardTitle>
          </HudCardHeader>
          <HudCardContent className="space-y-4 font-mono text-xs">
            <div>
              <h3 className="font-mono font-semibold uppercase tracking-wider text-foreground-secondary mb-2">
                Monochromatic Palette
              </h3>
              <p className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs">
                Strict black, white, and grayscale color scheme for a cohesive HUD aesthetic. Status colors use
                grayscale variations.
              </p>
            </div>

            <div>
              <h3 className="font-mono font-semibold uppercase tracking-wider text-foreground-secondary mb-2">
                Technical Typography
              </h3>
              <p className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs">
                Monospace fonts for data and labels, uppercase text for emphasis, and wide letter spacing for
                readability.
              </p>
            </div>

            <div>
              <h3 className="font-mono font-semibold uppercase tracking-wider text-foreground-secondary mb-2">
                Geometric Elements
              </h3>
              <p className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs">
                Corner brackets, grid patterns, wireframes, and geometric shapes create the futuristic HUD appearance.
              </p>
            </div>

            <div>
              <h3 className="font-mono font-semibold uppercase tracking-wider text-foreground-secondary mb-2">
                Headless & Composable
              </h3>
              <p className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs">
                Built on Radix UI primitives for accessibility and flexibility. Components are highly customizable and
                composable.
              </p>
            </div>
          </HudCardContent>
        </HudCard>

        {/* Footer */}
        <footer className="border-t border-border pt-8 text-center text-foreground-secondary font-mono tracking-[-0.03em] text-xs">
          <p>SAUCEUI v1.0.0 // MONOCHROMATIC HUD COMPONENT REGISTRY</p>
          <p className="mt-2">COMPATIBLE WITH REACT 19 // TAILWIND v4 // NEXT.JS 15</p>
        </footer>
      </div>
    </div>
  )
}
