import { useState } from 'react'
import type { MouseEvent as ReactMouseEvent } from 'react'
import { ArrowUpRight, Award, Clapperboard, X } from 'lucide-react'
import { Portfolio } from './components/Portfolio'
import { PortfolioModal } from './components/PortfolioModal'
import { Solutions } from './components/Solutions'
import { Services } from './components/Services'
import { Process } from './components/Process'
import { WhyChooseMe } from './components/WhyChooseMe'
import { Team } from './components/Team'
import { Testimonials } from './components/Testimonials'
import { ContactSection } from './components/ContactSection'
import { SiteFooter } from './components/SiteFooter'
import type { PortfolioCategory } from './data/portfolioPlaylists'

const VIDEO_URL = '/hero-bg.mp4'

const WHATSAPP_URL = 'https://wa.me/3392158887'
const ORDER_WHATSAPP_URL = 'https://wa.me/+923392158887'
const FIVERR_URL = 'https://www.fiverr.com/mirnaasir'

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Process', href: '#process' },
  { label: 'Team', href: '#team' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
]

const STATS = [
  { value: '500+', label: 'Videos Created' },
  { value: '95%', label: 'Client Satisfaction' },
  { value: '210+', label: 'People Served' },
]

function scrollToSection(e: ReactMouseEvent<HTMLAnchorElement>, href: string) {
  e.preventDefault()
  document.getElementById(href.slice(1))?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory | null>(null)

  return (
    <main className="relative h-[100dvh] w-full overflow-hidden">
      {/* ── Fixed cinematic background — a true document-level layer, never inside the
          scrolling container, so it can never be scrolled past or stop compositing ── */}
      <div className="fixed inset-0 -z-10">
        {/* Mobile crops hard (a tall viewport shows only ~26% of this 16:9 source), so the
            crop window is shifted right to frame both characters. Desktop is unchanged. */}
        <video
          className="h-full w-full object-cover object-[75%_50%] md:object-center"
          src={VIDEO_URL}
          autoPlay
          muted
          loop
          playsInline
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent" />
      </div>

      {/* ── Scrollable content — everything scrolls inside this layer, over the fixed video ── */}
      <div className="relative h-full w-full overflow-y-auto scroll-smooth">
        {/* ══════════════════════════ Hero Section ══════════════════════════ */}
        <section className="relative flex min-h- w-full flex-col justify-start">
          {/* ── Navbar ── */}
          <header className="relative z-30 flex shrink-0 items-center justify-between px-6 py-3 sm:px-10 lg:px-16 lg:py-7">
            <a
              href="#"
              className="font-podium text-2xl font-bold uppercase tracking-wider text-white sm:text-3xl"
            >
              FILM IO
            </a>

            <nav className="hidden items-center gap-6 lg:flex xl:gap-10">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => scrollToSection(e, link.href)}
                  className="font-inter text-sm uppercase tracking-widest text-white/80 transition hover:text-white"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-2 border border-white/30 px-6 py-3 font-inter text-xs uppercase tracking-widest text-white transition hover:border-white/60 hover:bg-white/10 lg:flex"
            >
              Get Started
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <button
              type="button"
              aria-label="Open menu"
              onClick={() => setMenuOpen(true)}
              className="flex flex-col items-end space-y-1.5 lg:hidden"
            >
              <div className="h-0.5 w-6 bg-white" />
              <div className="h-0.5 w-6 bg-white" />
              <div className="h-0.5 w-4 bg-white" />
            </button>
          </header>

          {/* ── Mobile menu overlay ── */}
          <div
            className={`fixed inset-0 z-50 flex flex-col bg-black/95 backdrop-blur-sm transition-all duration-500 lg:hidden ${
              menuOpen ? 'visible opacity-100' : 'invisible opacity-0'
            }`}
          >
            <div className="flex shrink-0 items-center justify-between px-6 py-5 sm:px-10">
              <span className="font-podium text-2xl font-bold uppercase tracking-wider text-white sm:text-3xl">
                FILM IO
              </span>
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setMenuOpen(false)}
                className="text-white"
              >
                <X className="h-7 w-7" />
              </button>
            </div>

            <div className="flex min-h-0 flex-1 flex-col justify-center gap-6 overflow-y-auto px-6 py-8 sm:px-10">
              {NAV_LINKS.map((link, i) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => {
                    scrollToSection(e, link.href)
                    setMenuOpen(false)
                  }}
                  style={{
                    transitionDelay: `${i * 80 + 100}ms`,
                    opacity: menuOpen ? 1 : 0,
                    transform: menuOpen ? 'translateY(0)' : 'translateY(20px)',
                    transitionProperty: 'opacity, transform',
                    transitionDuration: '500ms',
                  }}
                  className="font-podium text-4xl uppercase text-white sm:text-5xl"
                >
                  {link.label}
                </a>
              ))}

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                style={{
                  transitionDelay: `${NAV_LINKS.length * 80 + 100}ms`,
                  opacity: menuOpen ? 1 : 0,
                  transform: menuOpen ? 'translateY(0)' : 'translateY(20px)',
                  transitionProperty: 'opacity, transform',
                  transitionDuration: '500ms',
                }}
                className="mt-4 inline-flex w-fit items-center gap-2 border border-white/30 px-6 py-3 font-inter text-xs uppercase tracking-widest text-white transition-colors hover:border-white/60 hover:bg-white/10"
              >
                Get Started
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* ── Hero content ── */}
          <section className="relative z-20 flex flex-1 px-6 sm:px-10 lg:px-16">
            <div className="w-full pt-6 pb-2">
              {/* Tagline */}
              <div className="mb-6 flex animate-fade-up items-center gap-3 lg:mb-8">
                <Clapperboard className="h-4 w-4 text-white/70" />
                <span className="font-inter text-xs uppercase tracking-[0.3em] text-white/70 sm:text-sm">
                  Professional AI Video Creator
                </span>
              </div>

              {/* Heading */}
              <h1 className="animate-fade-up-delay-1 font-podium text-[clamp(2.4rem,7.2vw,3.5rem)] uppercase leading-[0.95] tracking-tight text-white md:text-[clamp(2.8rem,8vw,7rem)] md:leading-[0.82]">
                <span className="block">AI Videos.</span>
                <span className="block">Stunning.</span>
                <span className="block">Instant.</span>
              </h1>

              {/* Subtext */}
              <p className="mt-6 max-w-md animate-fade-up-delay-2 font-inter text-sm leading-relaxed text-white/70 sm:text-base lg:mt-8">
                From product promos to cinematic AI stories, I create scroll-stopping videos for brands, creators, and businesses.
                <br />
                <span className="font-bold text-white"></span>
              </p>

              {/* CTA row */}
              <div className="mt-5 flex animate-fade-up-delay-3 flex-wrap items-center gap-4 sm:gap-6 lg:mt-10">
                <a
                  href={ORDER_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 border border-white/40 bg-black px-5 py-3 font-inter text-[11px] uppercase tracking-widest text-white transition hover:border-white hover:bg-white/10 sm:px-7 sm:py-4 sm:text-xs"
                >
                  Order on WhatsApp
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>

                <a
                  href={FIVERR_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 border border-white/40 px-5 py-3 font-inter text-[11px] uppercase tracking-widest text-white transition hover:border-white hover:bg-white/10 sm:px-7 sm:py-4 sm:text-xs"
                >
                  View on Fiverr
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>

                <div className="hidden items-center gap-3 sm:flex">
                  <Award className="h-8 w-8 text-white/50" />
                  <div className="font-inter text-xs uppercase leading-tight tracking-wider text-white/60">
                    <div>Level 2</div>
                    <div>Fiverr Seller</div>
                  </div>
                </div>
              </div>

              {/* Stats row */}
              <div className="mt-8 flex animate-fade-up-delay-4 flex-wrap gap-6 sm:mt-10 sm:gap-12 lg:mt-14 lg:gap-16">
                {STATS.map((stat) => (
                  <div key={stat.label}>
                    <div className="font-inter text-2xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                      {stat.value}
                    </div>
                    <div className="mt-1 font-inter text-[9px] uppercase tracking-widest text-white/50 sm:text-xs">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </section>

        {/* ══════════════════════ Remaining sections ══════════════════════ */}
        <Portfolio onOpen={setActiveCategory} />
        <Solutions />
        <Services />
        <Process />
        <WhyChooseMe />
        <Team />
        <Testimonials />
        <ContactSection whatsappUrl={ORDER_WHATSAPP_URL} fiverrUrl={FIVERR_URL} />
        <SiteFooter />
      </div>

      <PortfolioModal category={activeCategory} onClose={() => setActiveCategory(null)} />
    </main>
  )
}
