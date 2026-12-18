// schema.org structured data, shared by every page through useSeo().
// Every page emits ONE @graph containing the Person and WebSite (so Google can
// connect all pages to the same entity) plus that page's own nodes.
import {
  SITE_URL, SITE_NAME, SITE_DESCRIPTION, SITE_ROLE, SITE_KEYWORDS, PROFILES, AUTHOR, X_HANDLE, OG_IMAGE,
} from '../site.config.js'

export const PERSON_ID = `${SITE_URL}/#person`
export const WEBSITE_ID = `${SITE_URL}/#website`
export const BLOG_ID = `${SITE_URL}/articles#blog`

const iso = (d) => (d instanceof Date ? d.toISOString().split('T')[0] : d)

export function personNode() {
  return {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: AUTHOR.name,
    alternateName: [SITE_NAME, `@${X_HANDLE}`],
    url: `${SITE_URL}/about`,
    image: { '@type': 'ImageObject', url: `${SITE_URL}${AUTHOR.avatar}` },
    jobTitle: SITE_ROLE,
    description: AUTHOR.bio,
    address: { '@type': 'PostalAddress', addressRegion: AUTHOR.location, addressCountry: 'US' },
    knowsAbout: SITE_KEYWORDS.filter((k) => k !== AUTHOR.location),
    sameAs: Object.values(PROFILES),
  }
}

export function websiteNode() {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: `${SITE_URL}/`,
    name: SITE_NAME,
    description: SITE_DESCRIPTION,
    inLanguage: 'en-US',
    publisher: { '@id': PERSON_ID },
    image: SITE_URL + OG_IMAGE,
  }
}

export function breadcrumbNode(crumbs) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: SITE_URL + c.path,
    })),
  }
}

/** The articles index, as a Blog with its posts listed. */
export function blogNode(posts) {
  return {
    '@type': 'Blog',
    '@id': BLOG_ID,
    url: `${SITE_URL}/articles`,
    name: `${SITE_NAME} Articles`,
    description: 'Articles and opinion on AI, automation, and solving real business problems with modern tech.',
    inLanguage: 'en-US',
    isPartOf: { '@id': WEBSITE_ID },
    author: { '@id': PERSON_ID },
    publisher: { '@id': PERSON_ID },
    blogPost: posts.map((p) => ({
      '@type': 'BlogPosting',
      '@id': `${SITE_URL}/articles/${p.slug}#article`,
      headline: p.title,
      url: `${SITE_URL}/articles/${p.slug}`,
      datePublished: iso(p.date),
    })),
  }
}

/** A full BlogPosting for an article page. */
export function articleNode(post) {
  const url = `${SITE_URL}/articles/${post.slug}`
  return {
    '@type': 'BlogPosting',
    '@id': `${url}#article`,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    url,
    headline: post.title.length > 110 ? post.title.slice(0, 107) + '...' : post.title,
    name: post.title,
    description: post.description,
    image: { '@type': 'ImageObject', url: post.cover ? SITE_URL + post.cover : `${SITE_URL}/og/${post.slug}.png`, width: 1200, height: 630 },
    datePublished: iso(post.date),
    dateModified: iso(post.updated || post.date),
    author: { '@id': PERSON_ID },
    publisher: { '@id': PERSON_ID },
    isPartOf: { '@id': BLOG_ID },
    inLanguage: 'en-US',
    keywords: post.tags.join(', '),
    articleSection: post.tags[0],
    wordCount: post.wordCount,
    timeRequired: `PT${post.readMinutes}M`,
  }
}

export function profilePageNode() {
  return {
    '@type': 'ProfilePage',
    '@id': `${SITE_URL}/about#page`,
    url: `${SITE_URL}/about`,
    name: `About ${AUTHOR.name}`,
    mainEntity: { '@id': PERSON_ID },
    isPartOf: { '@id': WEBSITE_ID },
  }
}

export function contactPageNode() {
  return {
    '@type': 'ContactPage',
    '@id': `${SITE_URL}/contact#page`,
    url: `${SITE_URL}/contact`,
    name: `Contact ${SITE_NAME}`,
    about: { '@id': PERSON_ID },
    isPartOf: { '@id': WEBSITE_ID },
  }
}
