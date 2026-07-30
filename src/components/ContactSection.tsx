import { ArrowRight, Briefcase, MessageCircle, Send } from 'lucide-react'
import { Reveal } from './Reveal'
import { CARD_CLASS, GlassSection, SectionHeader } from './SectionShell'

export function ContactSection({ whatsappUrl, fiverrUrl }: { whatsappUrl: string; fiverrUrl: string }) {
  const CARDS = [
    {
      icon: MessageCircle,
      title: 'WhatsApp',
      desc: 'Quick response, direct chat',
      linkLabel: 'Message Me',
      href: whatsappUrl,
    },
    {
      icon: Briefcase,
      title: 'Fiverr',
      desc: 'View my gigs & reviews',
      linkLabel: 'Hire Me on Fiverr',
      href: fiverrUrl,
    },
  ]

  return (
    <GlassSection id="contact">
      <SectionHeader
        icon={<Send className="h-3 w-3" />}
        tag="Get In Touch"
        title="Let's Create Something Amazing"
        description="Ready to transform your brand with stunning AI videos? Reach out through any of these channels."
      />

      <div className="mx-auto mt-12 grid max-w-2xl grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-16">
        {CARDS.map((item, i) => (
          <Reveal key={item.title} delay={i * 100}>
            <a
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`${CARD_CLASS} flex flex-col items-center p-8 text-center`}
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-transform duration-500 group-hover:scale-110">
                <item.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 font-podium text-lg uppercase tracking-wide text-white">{item.title}</h3>
              <p className="mt-1 font-inter text-sm text-white/60">{item.desc}</p>
              <span className="mt-4 inline-flex items-center gap-1.5 font-inter text-xs font-semibold uppercase tracking-widest text-white transition-all duration-300 group-hover:gap-2.5">
                {item.linkLabel}
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </a>
          </Reveal>
        ))}
      </div>
    </GlassSection>
  )
}
