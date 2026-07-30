import { Quote, Star } from 'lucide-react'
import { Reveal } from './Reveal'
import { CARD_CLASS, GlassSection, SectionHeader } from './SectionShell'

const TESTIMONIALS = [
  {
    text: "Absolutely blown away by the quality. The AI video ad he created for our product launch outperformed every other creative we've tested. Incredible ROI.",
    name: 'Sarah Mitchell',
    role: 'CEO, TechNova Solutions',
  },
  {
    text: 'The 3D animation quality was mind-blowing. He turned our brand story into a cinematic experience. Our social engagement increased by 300% in just one month.',
    name: 'James Rodriguez',
    role: 'Marketing Director, UrbanBite',
  },
  {
    text: "Fast, professional, and incredibly creative. The social media reels were exactly what our brand needed. We've been getting compliments from clients non-stop.",
    name: 'Aisha Patel',
    role: 'Founder, GlowUp Beauty',
  },
]

function initials(name: string) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
}

export function Testimonials() {
  return (
    <GlassSection id="testimonials">
      <SectionHeader
        icon={<Quote className="h-3 w-3" />}
        tag="Testimonials"
        title="What Clients Say"
        description="Real feedback from brands and creators who trusted me with their vision."
      />

      <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
        {TESTIMONIALS.map((item, i) => (
          <Reveal key={item.name} delay={i * 110}>
            <div className={`${CARD_CLASS} overflow-hidden p-7 sm:p-8`}>
              <Quote className="pointer-events-none absolute right-6 top-6 h-10 w-10 text-white/10" />

              <div className="flex gap-1 text-white">
                {Array.from({ length: 5 }).map((_, starIdx) => (
                  <Star key={starIdx} className="h-3.5 w-3.5 fill-white text-white" />
                ))}
              </div>

              <p className="relative mt-5 font-inter text-sm italic leading-relaxed text-white/70">{item.text}</p>

              <div className="mt-7 flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/10 font-inter text-xs font-semibold text-white">
                  {initials(item.name)}
                </div>
                <div>
                  <h4 className="font-inter text-sm font-semibold text-white">{item.name}</h4>
                  <span className="font-inter text-xs text-white/50">{item.role}</span>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </GlassSection>
  )
}
