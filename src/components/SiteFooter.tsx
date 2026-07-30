import type { MouseEvent as ReactMouseEvent } from 'react'
import { Camera, MessageCircle, Music2, Tv } from 'lucide-react'

const QUICK_LINKS = [
  { label: 'Services', id: 'services' },
  { label: 'Portfolio', id: 'portfolio' },
  { label: 'Testimonials', id: 'testimonials' },
  { label: 'Contact', id: 'contact' },
]

const SOCIAL_ICONS = [
  { icon: Camera, label: 'Instagram' },
  { icon: MessageCircle, label: 'WhatsApp' },
  { icon: Tv, label: 'YouTube' },
  { icon: Music2, label: 'TikTok' },
]

function scrollToId(e: ReactMouseEvent<HTMLAnchorElement>, id: string) {
  e.preventDefault()
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export function SiteFooter() {
  return (
    <footer className="relative w-full px-6 pb-10 pt-2 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-[1400px] rounded-[28px] border border-white/15 bg-black/55 shadow-[0_30px_100px_-20px_rgba(0,0,0,0.7)] backdrop-blur-[20px]">
        <div className="grid grid-cols-1 gap-10 p-8 sm:grid-cols-2 sm:p-12 lg:grid-cols-3 lg:p-16">
          <div>
            <span className="font-podium text-2xl font-bold uppercase tracking-wider text-white">FILM_IO</span>
            <p className="mt-4 max-w-xs font-inter text-sm leading-relaxed text-white/50">
              Creating stunning AI-powered videos that make brands unforgettable.
            </p>
          </div>

          <div>
            <h4 className="font-inter text-sm font-bold text-white">Quick Links</h4>
            <div className="mt-4 flex flex-col items-start gap-1">
              {QUICK_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => scrollToId(e, link.id)}
                  className="py-1.5 font-inter text-sm text-white/50 transition hover:pl-1.5 hover:text-white"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-inter text-sm font-bold text-white">Follow Me</h4>
            <div className="mt-4 flex gap-3">
              {SOCIAL_ICONS.map((social) => (
                <span
                  key={social.label}
                  aria-label={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/50 transition hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/10 hover:text-white"
                >
                  <social.icon className="h-4 w-4" />
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 px-8 py-5 text-center sm:px-12 lg:px-16">
          <p className="font-inter text-xs text-white/35">&copy; 2026 FILM_IO. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
