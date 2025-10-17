// "use client"

// import { useState } from "react"
// import { HudButton } from "@/registry/sauce/ui/hud-button"
// import { HudCard, HudCardContent, HudCardHeader, HudCardTitle } from "@/registry/sauce/ui/hud-card"
// import { MissionControlDashboard } from "@/registry/sauce/blocks/mission-control-dashboard"
// import { CommandCenter } from "@/registry/sauce/blocks/command-center"
// import { DataAnalysisPanel } from "@/registry/sauce/blocks/data-analysis-panel"

// export default function ExamplesPage() {
//   const [activeExample, setActiveExample] = useState<"mission" | "command" | "data" | null>(null)

//   if (activeExample === "mission") {
//     return (
//       <div>
//         <div className="fixed top-4 left-4 z-50">
//           <HudButton variant="outline" onClick={() => setActiveExample(null)}>
//             ← Back to Examples
//           </HudButton>
//         </div>
//         <MissionControlDashboard />
//       </div>
//     )
//   }

//   if (activeExample === "command") {
//     return (
//       <div>
//         <div className="fixed top-4 left-4 z-50">
//           <HudButton variant="outline" onClick={() => setActiveExample(null)}>
//             ← Back to Examples
//           </HudButton>
//         </div>
//         <CommandCenter />
//       </div>
//     )
//   }

//   if (activeExample === "data") {
//     return (
//       <div>
//         <div className="fixed top-4 left-4 z-50">
//           <HudButton variant="outline" onClick={() => setActiveExample(null)}>
//             ← Back to Examples
//           </HudButton>
//         </div>
//         <DataAnalysisPanel />
//       </div>
//     )
//   }

//   return (
//     <div className="min-h-screen bg-background p-8">
//       <div className="max-w-7xl mx-auto space-y-8">
//         <div className="border-b border-border pb-6">
//           <h1 className="text-4xl font-mono font-bold uppercase tracking-wider">Example Blocks</h1>
//           <p className="text-muted-foreground font-sans mt-2">
//             Complete composed examples showcasing SauceUI components in real-world scenarios
//           </p>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//           <HudCard className="cursor-pointer hover:border-foreground transition-colors">
//             <HudCardHeader>
//               <HudCardTitle>Mission Control</HudCardTitle>
//             </HudCardHeader>
//             <HudCardContent className="space-y-4">
//               <div className="aspect-video bg-muted/20 border border-border flex items-center justify-center">
//                 <span className="text-6xl">◉</span>
//               </div>
//               <p className="text-sm text-muted-foreground font-sans">
//                 Complete mission control dashboard with radar, telemetry, and system status displays
//               </p>
//               <HudButton className="w-full" corners="all" onClick={() => setActiveExample("mission")}>
//                 View Example
//               </HudButton>
//             </HudCardContent>
//           </HudCard>

//           <HudCard className="cursor-pointer hover:border-foreground transition-colors">
//             <HudCardHeader>
//               <HudCardTitle>Command Center</HudCardTitle>
//             </HudCardHeader>
//             <HudCardContent className="space-y-4">
//               <div className="aspect-video bg-muted/20 border border-border flex items-center justify-center">
//                 <span className="text-6xl">⊕</span>
//               </div>
//               <p className="text-sm text-muted-foreground font-sans">
//                 Central operations control with command panels, terminal, and tactical grid
//               </p>
//               <HudButton className="w-full" corners="all" onClick={() => setActiveExample("command")}>
//                 View Example
//               </HudButton>
//             </HudCardContent>
//           </HudCard>

//           <HudCard className="cursor-pointer hover:border-foreground transition-colors">
//             <HudCardHeader>
//               <HudCardTitle>Data Analysis</HudCardTitle>
//             </HudCardHeader>
//             <HudCardContent className="space-y-4">
//               <div className="aspect-video bg-muted/20 border border-border flex items-center justify-center">
//                 <span className="text-6xl">◈</span>
//               </div>
//               <p className="text-sm text-muted-foreground font-sans">
//                 Real-time data visualization with meters, waveforms, and 3D wireframes
//               </p>
//               <HudButton className="w-full" corners="all" onClick={() => setActiveExample("data")}>
//                 View Example
//               </HudButton>
//             </HudCardContent>
//           </HudCard>
//         </div>

//         <HudCard>
//           <HudCardHeader>
//             <HudCardTitle>About These Examples</HudCardTitle>
//           </HudCardHeader>
//           <HudCardContent className="space-y-4 font-sans text-sm">
//             <p>
//               These example blocks demonstrate how to compose multiple SauceUI components together to create complete,
//               production-ready interfaces with the HUD aesthetic.
//             </p>
//             <p>Each example showcases:</p>
//             <ul className="list-disc list-inside space-y-1 text-muted-foreground ml-4">
//               <li>Component composition and layout patterns</li>
//               <li>Responsive grid systems for different screen sizes</li>
//               <li>Real-time data visualization and animations</li>
//               <li>Interactive controls and status displays</li>
//               <li>Consistent monochromatic HUD styling throughout</li>
//             </ul>
//           </HudCardContent>
//         </HudCard>
//       </div>
//     </div>
//   )
// }
