import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

export function GlassSection({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <section id={id} className="relative w-full scroll-mt-10 px-6 py-16 sm:px-10 sm:py-20 lg:px-16 lg:py-24">
      <div className="mx-auto max-w-[1400px] rounded-[28px] border border-white/15 bg-black/55 p-8 shadow-[0_30px_100px_-20px_rgba(0,0,0,0.7)] backdrop-blur-[20px] sm:p-12 lg:p-16">
        {children}
      </div>
    </section>
  )
}

export function SectionHeader({
  icon,
  tag,
  title,
  description,
}: {
  icon: ReactNode
  tag: string
  title: ReactNode
  description: string
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <Reveal>
        <span className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-1.5 font-inter text-[11px] uppercase tracking-[0.3em] text-white/70">
          {icon}
          {tag}
        </span>
      </Reveal>

      <Reveal delay={100}>
        <h2 className="mt-6 font-podium text-4xl uppercase leading-[0.95] tracking-tight text-white sm:text-5xl lg:text-6xl">
          {title}
        </h2>
      </Reveal>

      <Reveal delay={200}>
        <p className="mt-5 font-inter text-sm leading-relaxed text-white/70 sm:text-base">{description}</p>
      </Reveal>
    </div>
  )
}

export const CARD_CLASS =
  'group relative h-full rounded-2xl border border-white/10 bg-white/5 transition-all duration-500 hover:-translate-y-1.5 hover:border-white/25 hover:bg-white/[0.07] hover:shadow-[0_20px_50px_-15px_rgba(255,255,255,0.15)]'
