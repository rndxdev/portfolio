import { computed, unref } from 'vue'
import { useHead } from '@unhead/vue'
import { useRoute } from 'vue-router'
import { SITE_URL, SITE_NAME, SITE_TITLE, SITE_DESCRIPTION, SITE_KEYWORDS, OG_IMAGE } from '../site.config'
import { personNode, websiteNode, breadcrumbNode } from '../lib/schema.js'

/**
 * Per-route SEO: title, description, keywords, canonical, robots, Open Graph,
 * Twitter cards, and one schema.org @graph (Person + WebSite + page nodes).
 *
 * @param {Object} opts
 * @param {string} [opts.title]        Page title ("| rndx" is appended).
 * @param {string} [opts.description]  Meta description (aim for 120 to 160 chars).
 * @param {string[]} [opts.keywords]   Page keywords; site keywords are appended.
 * @param {string} [opts.type]         Open Graph type: 'website' | 'article' | 'profile'.
 * @param {string} [opts.image]        OG image path or absolute URL.
 * @param {string} [opts.imageAlt]     Alt text for the share image.
 * @param {boolean} [opts.noindex]     Keep this page out of search results.
 * @param {{name:string,path:string}[]} [opts.breadcrumbs]
 * @param {Object[]} [opts.schema]     Extra schema.org nodes for this page.
 */
export function useSeo(opts = {}) {
  const route = useRoute()

  const fullTitle = computed(() => {
    const t = unref(opts.title)
    return t ? `${t} | ${SITE_NAME}` : SITE_TITLE
  })
  const description = computed(() => unref(opts.description) || SITE_DESCRIPTION)
  const url = computed(() => SITE_URL + (route.path === '/' ? '/' : route.path.replace(/\/$/, '')))
  const image = computed(() => {
    const img = unref(opts.image) || OG_IMAGE
    return img.startsWith('http') ? img : SITE_URL + img
  })
  const imageAlt = computed(() => unref(opts.imageAlt) || fullTitle.value)
  const type = computed(() => unref(opts.type) || 'website')
  const keywords = computed(() => [...new Set([...(unref(opts.keywords) || []), ...SITE_KEYWORDS])].join(', '))
  const robots = opts.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1'

  const graph = [websiteNode(), personNode()]
  const crumbs = unref(opts.breadcrumbs)
  if (crumbs && crumbs.length) graph.push(breadcrumbNode(crumbs))
  if (opts.schema) graph.push(...opts.schema)

  useHead({
    title: fullTitle,
    script: opts.noindex
      ? []
      : [{ type: 'application/ld+json', innerHTML: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }) }],
    meta: [
      { name: 'description', content: description },
      { name: 'keywords', content: keywords },
      { name: 'robots', content: robots },
      { property: 'og:title', content: fullTitle },
      { property: 'og:description', content: description },
      { property: 'og:type', content: type },
      { property: 'og:url', content: url },
      { property: 'og:image', content: image },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { property: 'og:image:alt', content: imageAlt },
      { name: 'twitter:title', content: fullTitle },
      { name: 'twitter:description', content: description },
      { name: 'twitter:image', content: image },
      { name: 'twitter:image:alt', content: imageAlt },
    ],
    link: [{ rel: 'canonical', href: url }],
  })
}
