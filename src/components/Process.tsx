import { Bot, CheckCircle2, PenTool, Settings, Palette } from 'lucide-react'
import { Reveal } from './Reveal'
import { GlassSection, SectionHeader } from './SectionShell'

const STEPS = [
  {
    number: '01',
    icon: PenTool,
    title: 'Script & Concept',
    desc: 'We begin by understanding your brand, audience, and goals. I craft a compelling script and creative concept tailored to your vision.',
  },
  {
    number: '02',
    icon: Palette,
    title: 'Visual Style',
    desc: 'Choosing the perfect visual direction — from color palettes to motion styles — ensuring every frame reflects your brand identity.',
  },
  {
    number: '03',
    icon: Bot,
    title: 'AI Video Creation',
    desc: 'Using cutting-edge AI tools, I generate stunning visuals, animations, and footage that bring the concept to life with precision.',
  },
  {
    number: '04',
    icon: CheckCircle2,
    title: 'Editing & Delivery',
    desc: 'Professional post-production with sound design, effects, and color grading. Delivered in your preferred format, ready to publish.',
  },
]

export function Process() {
  return (
    <GlassSection id="process">
      <SectionHeader
        icon={<Settings className="h-3 w-3" />}
        tag="How It Works"
        title="My Creative Process"
        description="A streamlined workflow designed to deliver exceptional results every time."
      />

      <div className="relative mt-16 grid grid-cols-1 gap-12 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4 lg:gap-6">
        <div className="pointer-events-none absolute left-20 right-20 top-9 hidden h-px bg-white/15 lg:block" />

        {STEPS.map((step, i) => (
          <Reveal key={step.number} delay={i * 100}>
            <div className="relative text-center">
              <span className="pointer-events-none absolute -top-4 right-2 font-inter text-6xl font-black text-white/5 sm:right-6">
                {step.number}
              </span>
              <div className="relative z-10 mx-auto flex h-[72px] w-[72px] items-center justify-center rounded-full border border-white/15 bg-black/70 text-white shadow-[0_0_0_6px_rgba(0,0,0,0.55)]">
                <step.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-6 font-podium text-lg uppercase tracking-wide text-white">{step.title}</h3>
              <p className="mx-auto mt-2 max-w-xs font-inter text-sm leading-relaxed text-white/60">{step.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </GlassSection>
  )
}
