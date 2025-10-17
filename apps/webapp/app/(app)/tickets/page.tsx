"use client"

import { HudTicket } from "@/registry/sauce/ui/hud-ticket"
import { Flame, Download, Star, Zap, Gift, Ticket } from "lucide-react"

export default function TicketsPage() {
  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-4xl font-bold font-mono uppercase tracking-wider">HUD Ticket Component</h1>
          <p className="text-muted-foreground">
            Retro-futuristic ticket components with customizable colors, sizes, and effects
          </p>
        </div>

        {/* Default Variant */}
        <section className="space-y-4">
          <h2 className="text-2xl font-mono uppercase tracking-wider">Default (Neon Yellow)</h2>
          <div className="flex flex-wrap gap-6">
            <HudTicket icon={<Flame className="w-5 h-5" />} />
          </div>
        </section>

        {/* Size Variants */}
        <section className="space-y-4">
          <h2 className="text-2xl font-mono uppercase tracking-wider">Size Variants</h2>
          <div className="flex flex-wrap items-center gap-6">
            <HudTicket size="sm" title="SMALL TICKET" price="$19.99" icon={<Star className="w-4 h-4" />} />
            <HudTicket size="md" title="MEDIUM TICKET" price="$34.50" icon={<Zap className="w-5 h-5" />} />
            <HudTicket size="lg" title="LARGE TICKET" price="$49.99" icon={<Gift className="w-6 h-6" />} />
          </div>
        </section>

        {/* Color Variants */}
        <section className="space-y-4">
          <h2 className="text-2xl font-mono uppercase tracking-wider">Color Variants</h2>
          <div className="flex flex-wrap gap-6">
            <HudTicket variant="default" title="DEFAULT" icon={<Flame className="w-5 h-5" />} />
            <HudTicket variant="cyan" title="CYAN TICKET" price="$29.99" icon={<Download className="w-5 h-5" />} />
            <HudTicket variant="red" title="RED TICKET" price="$39.99" icon={<Star className="w-5 h-5" />} />
            <HudTicket variant="primary" title="PRIMARY" price="$44.99" icon={<Zap className="w-5 h-5" />} />
            <HudTicket variant="secondary" title="SECONDARY" price="$24.99" icon={<Gift className="w-5 h-5" />} />
            <HudTicket variant="outline" title="OUTLINE" price="$19.99" icon={<Ticket className="w-5 h-5" />} />
          </div>
        </section>

        {/* Custom Content */}
        <section className="space-y-4">
          <h2 className="text-2xl font-mono uppercase tracking-wider">Custom Content</h2>
          <div className="flex flex-wrap gap-6">
            <HudTicket
              title="PREMIUM ACCESS"
              price="$99.00"
              subtitle="LIFETIME PASS"
              icon={<Star className="w-5 h-5 fill-current" />}
              variant="primary"
            />
            <HudTicket
              title="EARLY BIRD"
              price="€45.00"
              subtitle="LIMITED OFFER"
              icon={<Zap className="w-5 h-5" />}
              variant="cyan"
            />
            <HudTicket
              title="VIP BUNDLE"
              price="¥5,999"
              subtitle="EXCLUSIVE DEAL"
              icon={<Gift className="w-5 h-5" />}
              variant="red"
            />
          </div>
        </section>

        {/* Without Barcode */}
        <section className="space-y-4">
          <h2 className="text-2xl font-mono uppercase tracking-wider">Without Barcode</h2>
          <div className="flex flex-wrap gap-6">
            <HudTicket barcode={false} title="NO BARCODE" icon={<Download className="w-5 h-5" />} />
            <HudTicket barcode={false} variant="cyan" title="CLEAN DESIGN" icon={<Star className="w-5 h-5" />} />
          </div>
        </section>

        {/* Without Punch Hole */}
        <section className="space-y-4">
          <h2 className="text-2xl font-mono uppercase tracking-wider">Without Punch Hole</h2>
          <div className="flex flex-wrap gap-6">
            <HudTicket showPunchHole={false} title="NO HOLE" icon={<Flame className="w-5 h-5" />} />
            <HudTicket showPunchHole={false} variant="red" title="SOLID EDGE" icon={<Zap className="w-5 h-5" />} />
          </div>
        </section>

        {/* Non-animated */}
        <section className="space-y-4">
          <h2 className="text-2xl font-mono uppercase tracking-wider">Static (No Animation)</h2>
          <div className="flex flex-wrap gap-6">
            <HudTicket animated={false} title="STATIC TICKET" icon={<Download className="w-5 h-5" />} />
          </div>
        </section>

        {/* Use Cases */}
        <section className="space-y-4">
          <h2 className="text-2xl font-mono uppercase tracking-wider">Use Cases</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h3 className="text-lg font-mono uppercase tracking-wider text-muted-foreground">Digital Products</h3>
              <div className="space-y-3">
                <HudTicket
                  title="UI KIT PRO"
                  price="$79.00"
                  subtitle="INSTANT ACCESS"
                  icon={<Download className="w-5 h-5" />}
                  variant="default"
                />
                <HudTicket
                  title="ICON PACK"
                  price="$29.00"
                  subtitle="500+ ICONS"
                  icon={<Star className="w-5 h-5" />}
                  variant="cyan"
                />
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-mono uppercase tracking-wider text-muted-foreground">Event Tickets</h3>
              <div className="space-y-3">
                <HudTicket
                  title="TECH SUMMIT 2024"
                  price="$299.00"
                  subtitle="GENERAL ADMISSION"
                  icon={<Ticket className="w-5 h-5" />}
                  variant="primary"
                />
                <HudTicket
                  title="VIP PASS"
                  price="$599.00"
                  subtitle="ALL ACCESS"
                  icon={<Star className="w-5 h-5 fill-current" />}
                  variant="red"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Integration Example */}
        <section className="space-y-4">
          <h2 className="text-2xl font-mono uppercase tracking-wider">Integration Example</h2>
          <div className="border border-border rounded-lg p-6 bg-card">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-mono font-bold">Premium Design System</h3>
                  <p className="text-sm text-muted-foreground">Complete UI component library</p>
                </div>
                <HudTicket
                  size="sm"
                  title="BUY NOW"
                  price="$149"
                  subtitle="LIMITED TIME"
                  icon={<Zap className="w-4 h-4" />}
                  variant="default"
                />
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
