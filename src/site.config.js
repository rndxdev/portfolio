// Single source of truth for site-wide SEO metadata.
// ⚠️ If the site ever moves to another domain,
//    change SITE_URL below, everything else (canonical URLs, sitemap, OG tags)
//    derives from it automatically.
export const SITE_URL = 'https://rndx.dev'

export const SITE_NAME = 'rndx'
export const SITE_TITLE = 'rndx | Problem Solver, AI & Modern Tech Solutions'
export const SITE_DESCRIPTION =
  'Ryan (rndx) is a problem solver using AI and modern tech to build practical solutions for businesses and individuals, plus honest takes on all things tech.'

// Brand positioning, reused in the hero, schema.org data and share images.
export const SITE_ROLE = 'Problem Solver'
export const SITE_TAGLINE = 'AI & modern tech solutions for businesses and individuals'

// Target search phrases. Fed into schema.org knowsAbout + meta keywords.
// Keep page copy using these naturally; that's what actually ranks.
export const SITE_KEYWORDS = [
  'problem solver',
  'AI solutions',
  'AI automation',
  'business automation',
  'AI business solutions',
  'workflow automation',
  'AI for small business',
  'custom software solutions',
  'modern technology',
  'tech solutions for businesses',
  'tech help for individuals',
  'tech articles',
  'tech opinion',
  'Michigan',
]
export const SITE_LOCALE = 'en_US'
export const OG_IMAGE = '/og-image.png'

// Social / professional profiles, used for schema.org sameAs entity linking.
export const PROFILES = {
  x: 'https://x.com/rndx_dev',
  github: 'https://github.com/rndxdev',
}

// X (Twitter), the primary call to action across the site.
export const X_HANDLE = 'rndx_dev'
export const X_URL = `https://x.com/${X_HANDLE}`
export const X_FOLLOW_URL = `https://x.com/intent/follow?screen_name=${X_HANDLE}`

// Author card shown on the feed and on every article.
export const AUTHOR = {
  name: 'Ryan',
  avatar: '/images/avatar.jpg',
  // 3:1 banner, same as the X profile header.
  cover: '/images/cover.jpg',
  hours: 'Night owl. I build at night.',
  bio: 'Problem solver. I use AI and modern tech to build practical solutions for businesses and individuals, and write about what actually works.',
  location: 'Michigan',
  topics: 'AI, automation, business solutions',
}

// Posts to feature on the home page. Paste full post URLs, e.g.
//   'https://x.com/rndx_dev/status/1234567890'
// They render as native X embeds. Leave empty to show only the follow card.
export const X_FEATURED_POSTS = [
  'https://x.com/rndx_dev/status/2131794672754278817', // pinned post
]

// Privacy-friendly analytics (self-hosted Umami/Plausible, or Cloudflare, etc.).
// Off until `src` is set. See docs/SEO.md for the Umami setup steps.
//   Umami example:  { src: 'https://analytics.your-vps.com/script.js', websiteId: 'xxxx-xxxx' }
export const ANALYTICS = {
  src: '',
  websiteId: '',
}
