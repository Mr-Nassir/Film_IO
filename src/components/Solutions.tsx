import { Film, Megaphone, PackageOpen, Play, Smartphone } from 'lucide-react'
import { Reveal } from './Reveal'
import { CARD_CLASS, GlassSection, SectionHeader } from './SectionShell'

const SOLUTIONS = [
  {
    icon: PackageOpen,
    title: 'Product Promo Videos',
    desc: 'Showcase your products with stunning cinematic visuals that drive sales.',
  },
  {
    icon: Megaphone,
    title: 'AI Commercial Ads',
    desc: 'High-converting video ads powered by AI to capture attention instantly.',
  },
  {
    icon: Smartphone,
    title: 'Social Media Reels',
    desc: 'Scroll-stopping short-form videos optimized for Instagram, TikTok, and Shorts.',
  },
  {
    icon: Film,
    title: 'Brand Story Videos',
    desc: 'Captivate your audience with emotionally compelling brand narratives.',
  },
]

export function Solutions() {
  return (
    <GlassSection id="solutions">
      <SectionHeader
        icon={<Play className="h-3 w-3" />}
        tag="Solutions"
        title="Video Solutions for Every Business"
        description="Tailored video formats designed to achieve your marketing goals and connect with your audience."
      />

      <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
        {SOLUTIONS.map((item, i) => (
          <Reveal key={item.title} delay={i * 100}>
            <div className={`${CARD_CLASS} p-7`}>
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white">
                <item.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-podium text-lg uppercase tracking-wide text-white">{item.title}</h3>
              <p className="mt-2 font-inter text-sm leading-relaxed text-white/60">{item.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </GlassSection>
  )
}
