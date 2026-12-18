import { ViteSSG } from 'vite-ssg'
import App from './App.vue'
import { routes } from './router'
import { SITE_TITLE, SITE_DESCRIPTION, SITE_URL, SITE_NAME, OG_IMAGE, SITE_LOCALE, ANALYTICS, X_HANDLE, SITE_KEYWORDS, PROFILES } from './site.config'
import './styles/global.css'

export const createApp = ViteSSG(
  App,
  {
    routes,
    scrollBehavior() {
      return { top: 0 }
    },
  },
  ({ head, router, isClient }) => {
    // After a deploy, a tab that was already open still points at the old,
    // now-deleted page chunks, so navigating fails ("error loading dynamically
    // imported module"). Do a full page load of the target instead, which
    // fetches the new build. The timestamp guard stops a reload loop if the
    // chunk is genuinely broken.
    if (isClient) {
      const CHUNK_ERROR = /dynamically imported module|Importing a module script failed|Failed to fetch dynamically|error loading dynamically/i
      router.onError((error, to) => {
        if (!CHUNK_ERROR.test(error?.message || '')) return
        const last = Number(sessionStorage.getItem('chunk-reload-at') || 0)
        if (Date.now() - last < 10_000) return
        sessionStorage.setItem('chunk-reload-at', String(Date.now()))
        window.location.assign(to.fullPath)
      })
    }

    // Site-wide default head, pages override title/description via useSeo().
    head?.push({
      title: SITE_TITLE,
      meta: [
        { name: 'description', content: SITE_DESCRIPTION },
        { name: 'author', content: 'Ryan (rndx)' },
        { name: 'theme-color', content: '#0a0a0a' },
        { name: 'keywords', content: SITE_KEYWORDS.join(', ') },
        { property: 'og:site_name', content: SITE_NAME },
        { property: 'og:type', content: 'website' },
        { property: 'og:locale', content: SITE_LOCALE },
        { property: 'og:title', content: SITE_TITLE },
        { property: 'og:description', content: SITE_DESCRIPTION },
        { property: 'og:image', content: SITE_URL + OG_IMAGE },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:site', content: `@${X_HANDLE}` },
        { name: 'twitter:creator', content: `@${X_HANDLE}` },
        { name: 'twitter:title', content: SITE_TITLE },
        { name: 'twitter:description', content: SITE_DESCRIPTION },
        { name: 'twitter:image', content: SITE_URL + OG_IMAGE },
      ],
      link: [
        { rel: 'me', href: PROFILES.x },
        { rel: 'me', href: PROFILES.github },
        { rel: 'alternate', type: 'application/rss+xml', title: `${SITE_NAME} | Articles`, href: `${SITE_URL}/rss.xml` },
      ],
      // Privacy-friendly analytics, injected only when configured (see site.config.js).
      script: ANALYTICS.src
        ? [{ src: ANALYTICS.src, 'data-website-id': ANALYTICS.websiteId, defer: true, async: true }]
        : [],
    })
  },
)
