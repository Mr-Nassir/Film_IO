import { Award, Box, Film, Megaphone, PackageOpen, Smartphone, Sparkles } from 'lucide-react'
import { Reveal } from './Reveal'
import { CARD_CLASS, GlassSection, SectionHeader } from './SectionShell'

const SERVICES = [
  {
    icon: Megaphone,
    title: 'AI Video Ads',
    desc: 'High-converting video ads powered by AI that grab attention and drive results across all platforms.',
    tag: 'Most Popular',
  },
  {
    icon: PackageOpen,
    title: 'Product Promo Videos',
    desc: 'Stunning product showcases with cinematic visuals that make your products look irresistible.',
    tag: 'Trending',
  },
  {
    icon: Box,
    title: '3D Cartoon Animation',
    desc: 'Eye-catching 3D cartoon animations that bring characters and stories to life with AI precision.',
    tag: 'Creative',
  },
  {
    icon: Film,
    title: 'Cinematic Story Videos',
    desc: 'Emotionally compelling cinematic narratives that captivate audiences and tell your brand story.',
    tag: 'Premium',
  },
  {
    icon: Smartphone,
    title: 'Social Media Reels',
    desc: 'Viral-worthy short-form content optimized for Instagram, TikTok, and YouTube Shorts.',
    tag: 'Fast',
  },
  {
    icon: Award,
    title: 'Brand Commercials',
    desc: 'Professional brand commercials with cinematic quality that elevate your brand perception.',
    tag: 'Exclusive',
  },
]

export function Services() {
  return (
    <GlassSection id="services">
      <SectionHeader
        icon={<Sparkles className="h-3 w-3" />}
        tag="What I Offer"
        title="Services That Elevate Your Brand"
        description="Cutting-edge AI video solutions tailored to make your brand stand out in the digital world."
      />

      <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
        {SERVICES.map((item, i) => (
          <Reveal key={item.title} delay={i * 90}>
            <div className={`${CARD_CLASS} p-7 sm:p-8`}>
              <span className="absolute right-5 top-5 rounded-full border border-white/15 bg-white/10 px-3 py-1 font-inter text-[10px] uppercase tracking-widest text-white/70">
                {item.tag}
              </span>
              <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white">
                <item.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-6 font-podium text-xl uppercase tracking-wide text-white">{item.title}</h3>
              <p className="mt-2 font-inter text-sm leading-relaxed text-white/60">{item.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </GlassSection>
  )
}
