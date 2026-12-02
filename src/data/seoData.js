/**
 * UK Photography — SEO Metadata Configuration
 *
 * DOMAIN CONFIGURATION (Phase 12):
 * Leave `SITE_URL` as an empty string until the live production domain is configured.
 * When `SITE_URL` is set (e.g. 'https://yourdomain.com'), `PageSeo` automatically
 * emits canonical `<link rel="canonical">` and `og:url` metadata.
 */
export const SITE_URL = '';

export const SITE_NAME = 'UK Photography';

export const PAGE_SEO = {
  home: {
    path: '/',
    title: 'UK Photography | South Indian Traditional Photography & Films',
    description:
      'UK Photography is a South Indian traditional photography and videography studio in Mangalore capturing weddings, sacred Vedic ceremonies, and family milestones.',
    keywords:
      'UK Photography, South Indian wedding photography, Mangalore wedding photographer, traditional photography, Vedic ceremony photography, wedding films',
    ogImage: '/images/marriage/DSC_4627.JPG',
  },
  about: {
    path: '/about',
    title: 'About UK Photography | South Indian Wedding & Ceremony Studio',
    description:
      'Learn about UK Photography’s cultural focus on South Indian weddings, Brahmopadesha, Seemantham, engagements, and family milestone storytelling.',
    keywords:
      'About UK Photography, South Indian wedding studio, traditional ceremony photography, Mangalore photography studio',
    ogImage: '/images/outdoor/DSC_7565.JPG',
  },
  services: {
    path: '/services',
    title: 'Photography & Videography Services | UK Photography',
    description:
      'Explore UK Photography services: traditional photography, candid photography, traditional videography, cinematic highlights, pre-wedding, post-wedding, gimbal, and drone shoots.',
    keywords:
      'traditional photography, candid photography, wedding videography, cinematic highlights, gimbal shoots, drone shoots, UK Photography Mangalore',
    ogImage: '/images/brahmopadesha/DSC_8671.JPG',
  },
  portfolio: {
    path: '/portfolio',
    title: 'Portfolio & Photo Galleries | UK Photography',
    description:
      'Browse UK Photography galleries across South Indian weddings, engagement, marriage, Brahmopadesha, Seemantham, birthday, housewarming, reception, and outdoor shoots.',
    keywords:
      'UK Photography portfolio, South Indian wedding gallery, engagement photos, Brahmopadesha photography, outdoor photoshoot Mangalore',
    ogImage: '/images/wedding/DSC_4596.JPG',
  },
  films: {
    path: '/films',
    title: 'Wedding & Ceremony Films | UK Photography',
    description:
      'Watch original South Indian wedding films, cinematic highlights, engagement reels, and traditional ceremony videos captured by UK Photography.',
    keywords:
      'UK Photography films, South Indian wedding highlights, cinematic wedding film, Brahmopadesha video, engagement highlights',
    ogImage: '/images/wedding/DSC_4760.JPG',
  },
  testimonials: {
    path: '/testimonials',
    title: 'Client Experiences & Testimonials | UK Photography',
    description:
      'Read about UK Photography’s commitment to South Indian traditions, personal attention, and thoughtful wedding and ceremony coverage.',
    keywords:
      'UK Photography testimonials, client experiences, South Indian wedding photography feedback',
    ogImage: '/images/marriage/DSC_2159.JPG',
  },
  contact: {
    path: '/contact',
    title: 'Contact & Studio Enquiry | UK Photography Mangalore',
    description:
      'Contact UK Photography at Besant Complex, M.G. Road, Mangalore, or send your wedding and ceremony photography enquiry directly via WhatsApp.',
    keywords:
      'Contact UK Photography, Mangalore wedding photographer contact, Besant Complex M.G. Road Mangalore, wedding photography enquiry',
    ogImage: '/images/engagement/DSC_0150.JPG',
  },
};
