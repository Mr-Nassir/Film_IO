export type PlaylistVideo = {
  id: string
  title: string
  desc: string
  duration: string
}

export type PortfolioCategory = 'promo' | 'short-films' | 'cta' | 'memoirs' | 'motion' | 'youtube'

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
      {
        id: '1lrNVCjbxFVJQmIJvsIB85ZeTv8ut9aze',
        title: 'The Fox & Lantern Book Parlor Teaser',
        desc: 'A cinematic storybook teaser following an engraved-style fox through a lantern-lit forest to announce a new book parlor.',
        duration: '0:22',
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
      {
        id: '14WvxrxEf-CcwOfDS_iyfv17SM1qhiZJ_',
        title: 'Mia Lounge',
        desc: 'A vertical crime-drama short about loyalty, fear and power behind the doors of an upscale lounge.',
        duration: '0:59',
      },
      {
        id: '1ZtxUIOzyVwhIGWd6AyEWeETxY8Hrwl-4',
        title: 'The Circle',
        desc: 'A moody cinematic piece where a woman stands firm as ghostly figures of pressure swirl around her in the fog.',
        duration: '0:31',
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
      {
        id: '1XPtSM8NNWi_4D9UcbN_0wVCT3YDDN8nD',
        title: 'HANNA — Election 101',
        desc: 'Onboarding video for a campaign app, hosted by Mike, an animated pen-and-ink presenter with full lip sync.',
        duration: '4:56',
      },
      {
        id: '1vtF9Vv5EPyVA96raQoBBq5ZDJs_PECeU',
        title: 'HANNA — Campaign Onboarding Part 2',
        desc: 'Second onboarding episode where animated host Mike walks first-time candidates through the campaign war room.',
        duration: '4:58',
      },
      {
        id: '1o55N7QDZ_rqhnlvaKXTSqwxRtFbO6oX3',
        title: 'HANNA — Campaign Onboarding Part 3',
        desc: 'Final onboarding episode combining slide-driven explainers with a talking, gesturing animated presenter.',
        duration: '3:39',
      },
      {
        id: '1cfDV7tZG8ocOSJhURJraQnChguh7CC_c',
        title: 'A Moment of Magic — CIT Intro',
        desc: 'A bright branded intro inviting new volunteers into the Character in Training program.',
        duration: '0:41',
      },
      {
        id: '1_se1MQnJeisO3aKn7fWw0wGUHrSYbk5v',
        title: 'A Moment of Magic — Becoming a CIT',
        desc: 'A full training breakout session explaining auditions, requirements and the path to becoming a character volunteer.',
        duration: '10:02',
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
      {
        id: '1c_8tb_e0_R6s_KDHODgLW17by9U8SYyJ',
        title: 'My Imagination — A Living Audio Memoir',
        desc: "A golden storybook opens into Chef Liz Rogers' life of recipes, memories and imagination in this cinematic memoir.",
        duration: '5:04',
      },
      {
        id: '1GA623IKJ0bIahQjr2-o7HeXwFpC3vn1K',
        title: 'Jean Wilson — A Life Remembered',
        desc: 'A warm, handcrafted tribute that brings the life and memories of Jean Wilson to the screen.',
        duration: '3:44',
      },
      {
        id: '1ugivPERMViW3ZqOr9wwbcgrmt9-cg8QX',
        title: 'Glenn Armstrong — The Man Who Repaired Time',
        desc: 'A stop-motion style memory box about a small-town hardware store owner who cared for time and shared it with everyone.',
        duration: '6:13',
      },
      {
        id: '1YC3EDQn1bv0MAdTs5vuAxGvnbRLddufh',
        title: 'Cecil & Martha Smith — Tiny Town, Big Heart',
        desc: 'A hand-painted miniature Salem, Indiana tells the story of a man who built his town in miniature and the wife who cared for its people.',
        duration: '5:06',
      },
      {
        id: '1Dczu8CDscZdMNIh9p0SQdcFaYcj2o0_t',
        title: 'George & Joellen Meahl — The Line, the Harvest, the Flowers',
        desc: 'Nostalgic cinematic Americana honoring a couple whose quiet, everyday goodness became a lasting harvest for their county.',
        duration: '4:18',
      },
      {
        id: '1IW4nR3MqsxAmRVDxKsE7uQI3leFfdiqT',
        title: 'A Life of Service',
        desc: 'A biographical journey from schoolboy to soldier, capturing family, love and the moments that shaped one life.',
        duration: '1:46',
      },
    ],
  },
  motion: {
    name: 'Motion Graphics Playlist',
    typeLabel: 'Motion Graphics',
    videos: [
      {
        id: '1Vw1uViOp4lx2pAMU1alwhWbSPRtfLfZD',
        title: 'Motion Designer Showreel',
        desc: 'Smooth UI animation, app screens and kinetic captions in a fast-paced, multilingual motion design reel.',
        duration: '0:31',
      },
      {
        id: '16HE-BeAbJ6Ap1bG9249obZLnj4uAFBhr',
        title: 'AI Vibe Coding Promo',
        desc: 'Animated dashboards, web app mockups and bold callouts promoting AI-powered web app development.',
        duration: '0:34',
      },
      {
        id: '1HE_qCVKVZQdzOlkQTmjorHfVlqyd4os4',
        title: 'GlucoCheck Gold — Product Ad (16:9)',
        desc: 'A clean, premium product spot for a blood glucose meter with animated stats and on-screen typography.',
        duration: '0:19',
      },
      {
        id: '1ckTEocNbFCeujQ7PHNzWJ5Bf4ANAolDR',
        title: 'GlucoCheck Gold — Product Ad (9:16)',
        desc: 'The vertical cut of the GlucoCheck Gold spot, built for Reels, TikTok and Shorts.',
        duration: '0:19',
      },
      {
        id: '1O6PcDHeDFkBQwuiD6bcxTBms9h1E793U',
        title: 'Gold Particle Logo Reveal',
        desc: 'An elegant logo reveal with flowing gold particles and glowing light trails.',
        duration: '0:53',
      },
    ],
  },
  youtube: {
    name: 'YouTube Shorts Playlist',
    typeLabel: 'YouTube Short',
    videos: [
      {
        id: '1xLH1X40e_9u1Dtfo5iNdcbU4Rgtu8Lz4',
        title: 'Dr Soko — What Was Inside 28 Steroid Products?',
        desc: 'A data reel breaking down lab results on labeled steroid products with animated charts.',
        duration: '0:38',
      },
      {
        id: '1rs82EhrHwy1Bqwn3bQE0SyJwwK2k9YTH',
        title: 'Dr Soko — 600 mg of Testosterone a Week',
        desc: 'A fitness data reel comparing muscle gains with and without training and testosterone.',
        duration: '0:43',
      },
      {
        id: '1JByvO4HciTEuu2BnNcNKFHdNrZAywY9f',
        title: 'Dr Soko — Which Machine Burns the Most Fat?',
        desc: 'Treadmill vs elliptical vs rower: a quick animated breakdown of calories burned.',
        duration: '0:38',
      },
      {
        id: '1rG9qwsuAeChVeLrGfpCrRPdC2iQxvXol',
        title: 'Can a Whale Swallow You?',
        desc: 'A playful stick-figure explainer on what would really happen inside a whale.',
        duration: '0:52',
      },
      {
        id: '1d4nWu9_lP5p7rotFG4UKtF-W9RZ2M-H7',
        title: 'What Happens If You Get Struck by Lightning',
        desc: 'A fast, animated science short on what lightning actually does to the human body.',
        duration: '0:52',
      },
      {
        id: '1CQco-d9M2xvhUcibUsFHh8YtF5Uya0GK',
        title: 'What If You Stepped in Quicksand All Alone',
        desc: 'A what-if survival short showing how quicksand works and how to get out.',
        duration: '0:48',
      },
      {
        id: '1vpclNuNWGjygjD4m4GDMJMjfil7YoNzE',
        title: 'What If You Opened a Plane Door Mid Flight',
        desc: 'An animated explainer on cabin pressure and why a plane door will not open at cruising altitude.',
        duration: '0:51',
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
