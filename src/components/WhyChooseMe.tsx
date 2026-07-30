import { BookOpen, Gem, Paintbrush, Star, Tags, Zap } from 'lucide-react'
import { Reveal } from './Reveal'
import { CARD_CLASS, GlassSection, SectionHeader } from './SectionShell'

const REASONS = [
  {
    icon: Zap,
    title: 'Fast Delivery',
    desc: 'Quick turnaround times without compromising quality. Get your videos when you need them.',
  },
  {
    icon: BookOpen,
    title: 'Creative Storytelling',
    desc: 'Every video tells a story that resonates with your audience and strengthens your brand narrative.',
  },
  {
    icon: Gem,
    title: 'High-Quality Visuals',
    desc: 'Cinema-grade visual quality powered by the latest AI technology for stunning, professional results.',
  },
  {
    icon: Paintbrush,
    title: 'Custom Brand Style',
    desc: 'Every video is crafted to match your unique brand identity, ensuring consistency across all content.',
  },
  {
    icon: Tags,
    title: 'Affordable Packages',
    desc: 'Premium quality at competitive prices. Flexible packages designed for businesses of all sizes.',
  },
]

export function WhyChooseMe() {
  return (
    <GlassSection id="why-me">
      <SectionHeader
        icon={<Star className="h-3 w-3" />}
        tag="Why Choose Me"
        title="What Makes Me Different"
        description="I don't just make videos — I create visual experiences that leave lasting impressions."
      />

      <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-5">
        {REASONS.map((item, i) => (
          <Reveal key={item.title} delay={i * 90}>
            <div className={`${CARD_CLASS} p-6 text-center after:absolute after:inset-x-0 after:bottom-0 after:h-[3px] after:origin-left after:scale-x-0 after:rounded-b-2xl after:bg-white/50 after:transition-transform after:duration-500 hover:after:scale-x-100`}>
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white">
                <item.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-podium text-base uppercase tracking-wide text-white">{item.title}</h3>
              <p className="mt-2 font-inter text-xs leading-relaxed text-white/60">{item.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </GlassSection>
  )
}
