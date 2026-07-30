export type PlaylistVideo = {
  id: string
  title: string
  desc: string
  duration: string
}

export type PortfolioCategory = 'promo' | 'short-films' | 'cta' | 'memoirs'

export const PLAYLISTS: Record<
  PortfolioCategory,
  { name: string; typeLabel: string; videos: PlaylistVideo[] }
> = {
  promo: {
    name: 'Product Ads Playlist',
    typeLabel: 'AI Product Ad',
    videos: [
      {
        id: '1BjpF2n0_svEJBL20eONp4hUJn-batYNo',
        title: 'Miller Window Coverings Commercial',
        desc: "A humorous narrative-driven ad featuring a dog's perspective on professional window shade installation and savings.",
        duration: '0:15',
      },
      {
        id: '1K8trn_8--wXTCU1sfm8e3PoJ8SW_au-e',
        title: 'Luxury Jewelry Commercial',
        desc: 'Cinematic AI product showcase highlighting timeless elegance and precision craftsmanship.',
        duration: '0:15',
      },
      {
        id: '1VZmWPH-Sq6eXKzWz9b4LlDV1FntRB6cY',
        title: 'Lucky Ray Pug Lamp',
        desc: 'Aesthetic product showcase highlighting cozy room vibes and lighting effects.',
        duration: '0:20',
      },
      {
        id: '1GjIV4IGgkM0-b3sTRcKh8x2Sdpdpw9uP',
        title: 'Natural Wellness Journey',
        desc: 'A visual narrative of recovery through daily grounding practices.',
        duration: '0:15',
      },
      {
        id: '1Yesnw6p6lgTImOOYdKhcwfHtwGHVm9Zl',
        title: 'Revival Hair Oil Ad',
        desc: 'A minimalist commercial focusing on the journey from hair regrowth frustration to natural solutions.',
        duration: '0:25',
      },
      {
        id: '1CRHlS2mxPdEycME0S-_XE09hzd6vJvA1',
        title: 'Vending Machine Ad',
        desc: 'Sleek, automated machines delivering instant snacks and beverages 24/7.',
        duration: '0:18',
      },
      {
        id: '1yRGkxEptH0-kq5c5OUas_T03jL0ThoX5',
        title: 'Fitness App Campaign',
        desc: 'High-energy, motivational ad campaign promoting health and active lifestyle.',
        duration: '0:20',
      },
    ],
  },
  'short-films': {
    name: 'Short Films Playlist',
    typeLabel: 'AI Short Film',
    videos: [
      {
        id: '1lkgnBY1WjrQrJWJehAxaiiJmcprVut6o',
        title: 'Episode 01',
        desc: 'Cinematic AI-generated short stories crafted with emotion, visuals, and storytelling — Part 1.',
        duration: '0:45',
      },
      {
        id: '10_cqZ1zm0pQ24U7MGnHPww_fPI94gMYn',
        title: 'Episode 02',
        desc: 'Cinematic AI-generated short stories crafted with emotion, visuals, and storytelling — Part 2.',
        duration: '0:45',
      },
      {
        id: '1aXz4aXRmM4yqxf1rBQbrWt3aKO3Ov72I',
        title: 'Episode 03',
        desc: 'Cinematic AI-generated short stories crafted with emotion, visuals, and storytelling — Part 3.',
        duration: '0:45',
      },
    ],
  },
  cta: {
    name: 'Informative / CTA Playlist',
    typeLabel: 'AI Informative / CTA',
    videos: [
      {
        id: '1zW455PstJ9v9kwOMhiUe8t4fTR60aGr2',
        title: 'Project 2033',
        desc: 'A compelling political call to action focused on reclaiming democratic power and resurrecting the American middle class.',
        duration: '1:00',
      },
      {
        id: '1-lfeHr76_MlswQVpelfNYtOkWVFKzl5T',
        title: 'Ummah United Promotional Video',
        desc: 'A compelling advocacy piece focused on bringing believers together for a straightforward, universal goal.',
        duration: '1:00',
      },
      {
        id: '1R5esdmkY_82IGnFsnrRL0Ns7M6PbUgeV',
        title: 'Historical Narrative Video',
        desc: "Dramatic storytelling of Pastor Peter Muhlenberg's transition from the pulpit to the battlefield during the American Revolution.",
        duration: '1:00',
      },
      {
        id: '1jnhiBmH-IMJtYOnf3O6gthtOViztRqR1',
        title: 'Historical Profile Video',
        desc: "Engaging narrative detailing John Jay's legacy and the founding of the American Bible Society.",
        duration: '1:00',
      },
      {
        id: '12Z7VZjnxN-iWKhs7WYXTAZ1eua_apwko',
        title: 'C.S. Lewis Documentary',
        desc: 'Compelling biographical overview of the atheist-turned-apologetic writer and his impact during WWII.',
        duration: '1:00',
      },
    ],
  },
  memoirs: {
    name: 'Cinematic Memoirs Playlist',
    typeLabel: 'AI Cinematic Memoir',
    videos: [
      {
        id: '1pm7sY-UdmpFO-25t5smkV0vxLI4DcGc5',
        title: 'Wedding Story Highlights',
        desc: 'A sentimental, chronological journey documenting the relationship and milestone moments of Kellisha and Jordan.',
        duration: '1:00',
      },
      {
        id: '1mCMyODDKPl8i1HY4GlIRfaERu0OrVl2g',
        title: 'Biographical Narrative Video',
        desc: 'A personal story of faith, family, and resilience following a journey from childhood to the Navy and fatherhood.',
        duration: '1:00',
      },
      {
        id: '1Bs4wi2BSU1C2SxdzZh3vyX5unUgYvdWR',
        title: 'Blended Family Journey Video',
        desc: 'A heartfelt storytelling piece documenting the union of two families and their children.',
        duration: '1:00',
      },
      {
        id: '1n7JcmanR-yaCaQa4-uTMWomyB4e8YIYF',
        title: 'Cinematic Romance Narrative',
        desc: 'A sentimental storytelling video following a relationship from childhood to lifelong commitment.',
        duration: '1:00',
      },
      {
        id: '1qVo-TKK8p4pXUN6qt2sB60WzinJsvyjE',
        title: 'Couple Love Story',
        desc: 'A cinematic couple journey through Jerusalem leading to a heartfelt surprise proposal and unforgettable memories.',
        duration: '1:00',
      },
    ],
  },
}

export function driveStreamUrl(id: string) {
  return `https://docs.google.com/uc?export=download&id=${id}`
}

export function driveThumbnailUrl(id: string) {
  return `https://drive.google.com/thumbnail?id=${id}&sz=w400`
}

export function driveEmbedUrl(id: string) {
  return `https://drive.google.com/file/d/${id}/preview`
}
