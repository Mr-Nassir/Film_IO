import { Images, Play } from 'lucide-react'
import type { PortfolioCategory } from '../data/portfolioPlaylists'
import { Reveal } from './Reveal'
import { GlassSection, SectionHeader } from './SectionShell'
import productAdsImg from '../assets/portfolio/product-ads.png'
import shortFilmsImg from '../assets/portfolio/short-films.jpeg'
import ctaImg from '../assets/portfolio/cta.png'
import cinematicMemoriesImg from '../assets/portfolio/cinematic-memories.png'
import motionGraphicsImg from '../assets/portfolio/motion-graphics.jpg'
import youtubeShortsImg from '../assets/portfolio/youtube-shorts.jpg'

const PORTFOLIO_ITEMS: { category: PortfolioCategory; title: string; description: string; image: string }[] = [
  {
    category: 'promo',
    title: 'Product Ads',
    description: 'Creative AI-powered product commercials designed to grab attention and boost brand appeal.',
    image: productAdsImg,
  },
  {
    category: 'short-films',
    title: 'Short Films',
    description: 'Cinematic AI-generated short stories crafted with emotion, visuals, and storytelling.',
    image: shortFilmsImg,
  },
  {
    category: 'cta',
    title: 'Informative / CTA',
    description: 'Powerful AI-crafted narratives designed to inform, inspire, and drive action.',
    image: ctaImg,
  },
  {
    category: 'memoirs',
    title: 'Cinematic Memoirs',
    description: 'Emotion-driven cinematic stories crafted with powerful visuals, memories, and storytelling.',
    image: cinematicMemoriesImg,
  },
  {
    category: 'motion',
    title: 'Motion Graphics',
    description: 'Clean UI animation, kinetic type and brand motion for apps, products and promos.',
    image: motionGraphicsImg,
  },
  {
    category: 'youtube',
    title: 'YouTube Shorts',
    description: 'Viral-ready shorts and data reels: what-if explainers, science facts and fitness stats.',
    image: youtubeShortsImg,
  },
]

export function Portfolio({ onOpen }: { onOpen: (category: PortfolioCategory) => void }) {
  return (
    <GlassSection id="portfolio">
      <SectionHeader
        icon={<Images className="h-3 w-3" />}
        tag="My Work"
        title="Featured Portfolio"
        description="A selection of premium AI videos crafted for brands, creators and businesses."
      />

      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-8">
        {PORTFOLIO_ITEMS.map((item, i) => (
          <Reveal key={item.title} delay={i * 120}>
            <button
              type="button"
              onClick={() => onOpen(item.category)}
              aria-label={`Watch ${item.title} project`}
              className="group relative block w-full cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-white/5 text-left transition-all duration-500 hover:-translate-y-2 hover:border-white/30 hover:shadow-[0_25px_60px_-15px_rgba(255,255,255,0.25)]"
            >
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.08]"
                />
              </div>

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 p-5">
                <h3 className="font-podium text-xl uppercase tracking-wide text-white">{item.title}</h3>
                <p className="mt-2 font-inter text-xs leading-relaxed text-white/70 sm:text-sm">
                  {item.description}
                </p>
              </div>

              {/* Hover overlay */}
              <div className="pointer-events-none absolute inset-0 flex scale-105 flex-col items-center justify-center gap-3 bg-black/60 opacity-0 transition-all duration-300 ease-out group-hover:scale-100 group-hover:opacity-100">
                <span className="flex h-14 w-14 scale-[0.8] items-center justify-center rounded-full border border-white/40 bg-white/10 shadow-[0_0_30px_rgba(255,255,255,0.4)] backdrop-blur-md transition-transform duration-300 ease-out group-hover:scale-100 sm:h-16 sm:w-16">
                  <Play className="h-5 w-5 fill-white text-white sm:h-6 sm:w-6" />
                </span>
                <span className="font-inter text-[11px] uppercase tracking-[0.25em] text-white sm:text-xs">
                  Watch Project
                </span>
              </div>
            </button>
          </Reveal>
        ))}
      </div>
    </GlassSection>
  )
}
