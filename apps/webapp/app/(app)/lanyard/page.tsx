"use client"

import { HudLanyard } from "@/registry/sauce/ui/hud-lanyard"
import { HudContainer } from "@/registry/sauce/ui/hud-container"
import { HudCard } from "@/registry/sauce/ui/hud-card"
import { motion } from "motion/react"

export default function LanyardPage() {
  return (
    <div className="min-h-screen bg-black p-8">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center space-y-4">
          <h1 className="text-5xl font-brut-bold text-white">HUD LANYARD</h1>
          <p className="text-white/60 font-mono text-xs tracking-wider uppercase">Event badges and ID cards with HUD styling</p>
        </motion.div>

        {/* Examples Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Event Badge */}
          <HudContainer title="EVENT BADGE">
            <div className="flex justify-center p-8">
              <HudLanyard
                logo={
                  <svg width="80" height="20" viewBox="0 0 80 20" fill="none">
                    <path d="M0 10L10 0L20 10L10 20L0 10Z" fill="white" />
                    <text x="25" y="15" fill="white" fontSize="12" fontFamily="monospace">
                      SAUCEUI
                    </text>
                  </svg>
                }
                date="JAN 15 2025"
                mainText="SHIP"
                mainTextSize="lg"
                name="Alex Chen"
                title="VIRTUAL ATTENDEE"
                footer="SAUCEUI.COM/EVENT"
                qrCode
                particleEffect
              />
            </div>
          </HudContainer>

          {/* ID Card */}
          <HudContainer title="ID CARD">
            <div className="flex justify-center p-8">
              <HudLanyard
                logo={
                  <div className="w-12 h-12 rounded-full bg-white/10 border border-white/30 flex items-center justify-center">
                    <span className="text-white font-mono text-xs">AC</span>
                  </div>
                }
                date="2025"
                mainText="ID"
                mainTextSize="md"
                subtitle="EMPLOYEE"
                name="Alex Chen"
                title="SENIOR ENGINEER"
                footer="ID: 00123456"
                showLanyard={false}
                animated={false}
              />
            </div>
          </HudContainer>

          {/* Access Card */}
          <HudContainer title="ACCESS CARD">
            <div className="flex justify-center p-8">
              <HudLanyard
                logo={<div className="text-white font-mono text-xs tracking-widest">SECURITY</div>}
                date="LEVEL 5"
                mainText="A5"
                mainTextSize="xl"
                subtitle="CLEARANCE"
                name="Morgan Blake"
                title="AUTHORIZED PERSONNEL"
                footer="EXPIRES: 12/2025"
                lanyardText="ACCESS"
              />
            </div>
          </HudContainer>

          {/* Conference Badge */}
          <HudContainer title="CONFERENCE">
            <div className="flex justify-center p-8">
              <HudLanyard
                logo={
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 border-2 border-white/50 rotate-45" />
                    <span className="text-white font-mono text-xs">CONF</span>
                  </div>
                }
                date="MAR 2025"
                mainText="DEV"
                mainTextSize="lg"
                subtitle="SUMMIT"
                name="Jordan Lee"
                title="SPEAKER"
                footer="DEVCONF.IO"
                qrCode
                particleEffect
                lanyardText="DEVCONF"
              />
            </div>
          </HudContainer>

          {/* VIP Pass */}
          <HudContainer title="VIP PASS">
            <div className="flex justify-center p-8">
              <HudLanyard
                logo={<div className="text-white font-bold text-xl">★</div>}
                date="2025"
                mainText="VIP"
                mainTextSize="xl"
                name="Taylor Swift"
                title="BACKSTAGE ACCESS"
                footer="ALL AREAS"
                lanyardText="VIP"
              />
            </div>
          </HudContainer>

          {/* Minimal Badge */}
          <HudContainer title="MINIMAL">
            <div className="flex justify-center p-8">
              <HudLanyard
                mainText="01"
                mainTextSize="xl"
                name="Sam Rivera"
                title="ATTENDEE"
                showLanyard={false}
                animated={false}
              />
            </div>
          </HudContainer>
        </div>

        {/* Installation */}
        <HudCard title="INSTALLATION">
          <div className="space-y-4">
            <div className="bg-black/50 p-4 rounded border border-white/10 font-mono text-sm text-white/80">
              <div className="text-white/50 mb-2"># Install component</div>
              <div>npx sauceui add hud-lanyard</div>
            </div>
          </div>
        </HudCard>

        {/* Usage Example */}
        <HudCard title="USAGE EXAMPLE">
          <div className="bg-black/50 p-4 rounded border border-white/10 font-mono text-xs text-white/80 overflow-x-auto">
            <pre>{`import { HudLanyard } from '@/components/sauce/hud-lanyard'

export default function EventBadge() {
  return (
    <HudLanyard
      logo={<YourLogo />}
      date="JAN 15 2025"
      mainText="SHIP"
      mainTextSize="lg"
      name="Alex Chen"
      title="VIRTUAL ATTENDEE"
      footer="EVENT.COM"
      qrCode
      particleEffect
    />
  )
}`}</pre>
          </div>
        </HudCard>

        {/* Props Table */}
        <HudCard title="COMPONENT API">
          <div className="overflow-x-auto">
            <table className="w-full text-sm font-mono">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left py-2 px-4 text-white/70">Prop</th>
                  <th className="text-left py-2 px-4 text-white/70">Type</th>
                  <th className="text-left py-2 px-4 text-white/70">Default</th>
                  <th className="text-left py-2 px-4 text-white/70">Description</th>
                </tr>
              </thead>
              <tbody className="text-white/60">
                <tr className="border-b border-white/5">
                  <td className="py-2 px-4">name</td>
                  <td className="py-2 px-4">string</td>
                  <td className="py-2 px-4">-</td>
                  <td className="py-2 px-4">Name displayed on badge (required)</td>
                </tr>
                <tr className="border-b border-white/5">
                  <td className="py-2 px-4">logo</td>
                  <td className="py-2 px-4">ReactNode</td>
                  <td className="py-2 px-4">-</td>
                  <td className="py-2 px-4">Logo or icon in header</td>
                </tr>
                <tr className="border-b border-white/5">
                  <td className="py-2 px-4">date</td>
                  <td className="py-2 px-4">string</td>
                  <td className="py-2 px-4">-</td>
                  <td className="py-2 px-4">Date or year in header</td>
                </tr>
                <tr className="border-b border-white/5">
                  <td className="py-2 px-4">mainText</td>
                  <td className="py-2 px-4">string</td>
                  <td className="py-2 px-4">-</td>
                  <td className="py-2 px-4">Large text in center</td>
                </tr>
                <tr className="border-b border-white/5">
                  <td className="py-2 px-4">mainTextSize</td>
                  <td className="py-2 px-4">'sm' | 'md' | 'lg' | 'xl'</td>
                  <td className="py-2 px-4">'xl'</td>
                  <td className="py-2 px-4">Size of main text</td>
                </tr>
                <tr className="border-b border-white/5">
                  <td className="py-2 px-4">title</td>
                  <td className="py-2 px-4">string</td>
                  <td className="py-2 px-4">-</td>
                  <td className="py-2 px-4">Job title or role</td>
                </tr>
                <tr className="border-b border-white/5">
                  <td className="py-2 px-4">footer</td>
                  <td className="py-2 px-4">string</td>
                  <td className="py-2 px-4">-</td>
                  <td className="py-2 px-4">Footer text (URL, ID, etc.)</td>
                </tr>
                <tr className="border-b border-white/5">
                  <td className="py-2 px-4">qrCode</td>
                  <td className="py-2 px-4">boolean</td>
                  <td className="py-2 px-4">false</td>
                  <td className="py-2 px-4">Show QR code placeholder</td>
                </tr>
                <tr className="border-b border-white/5">
                  <td className="py-2 px-4">showLanyard</td>
                  <td className="py-2 px-4">boolean</td>
                  <td className="py-2 px-4">true</td>
                  <td className="py-2 px-4">Show lanyard strap</td>
                </tr>
                <tr className="border-b border-white/5">
                  <td className="py-2 px-4">lanyardText</td>
                  <td className="py-2 px-4">string</td>
                  <td className="py-2 px-4">'SAUCEUI'</td>
                  <td className="py-2 px-4">Text on lanyard strap</td>
                </tr>
                <tr className="border-b border-white/5">
                  <td className="py-2 px-4">animated</td>
                  <td className="py-2 px-4">boolean</td>
                  <td className="py-2 px-4">true</td>
                  <td className="py-2 px-4">Enable animations</td>
                </tr>
                <tr className="border-b border-white/5">
                  <td className="py-2 px-4">particleEffect</td>
                  <td className="py-2 px-4">boolean</td>
                  <td className="py-2 px-4">false</td>
                  <td className="py-2 px-4">Show particle dispersion effect</td>
                </tr>
              </tbody>
            </table>
          </div>
        </HudCard>
      </div>
    </div>
  )
}
