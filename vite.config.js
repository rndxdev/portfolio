import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'
import Sitemap from 'vite-plugin-sitemap'
import { marked } from 'marked'
import { Resvg } from '@resvg/resvg-js'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'
import { readPosts } from './src/lib/postsNode.js'
import { SITE_URL, SITE_NAME, SITE_DESCRIPTION } from './src/site.config.js'

const __dirname = dirname(fileURLToPath(import.meta.url))
const BLOG_DIR = resolve(__dirname, 'src/content/blog')
const xmlEscape = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

// Fetch the real GitHub contribution calendar (public, no token) at build time and
// expose it as `virtual:github-contributions`. Parses GitHub's own HTML fragment.
function githubContributions(username) {
  const VIRTUAL_ID = 'virtual:github-contributions'
  const RESOLVED_ID = '\0' + VIRTUAL_ID
  let cache = null

  function parse(html) {
    const tips = {}
    const tipRe = /<tool-tip[^>]*for="([^"]+)"[^>]*>([\s\S]*?)<\/tool-tip>/g
    let t
    while ((t = tipRe.exec(html))) tips[t[1]] = t[2].replace(/<[^>]*>/g, '').trim()

    const tagRe = /<td[^>]*class="[^"]*ContributionCalendar-day[^"]*"[^>]*>/g
    const days = []
    let m
    while ((m = tagRe.exec(html))) {
      const tag = m[0]
      const date = (tag.match(/data-date="([^"]+)"/) || [])[1]
      if (!date) continue
      const level = parseInt((tag.match(/data-level="(\d+)"/) || [])[1] || '0', 10)
      const id = (tag.match(/id="([^"]+)"/) || [])[1]
      days.push({ date, level, tip: (id && tips[id]) || null })
    }
    days.sort((a, b) => a.date.localeCompare(b.date))

    const weeks = []
    let col = null
    for (const d of days) {
      const dow = new Date(d.date + 'T00:00:00Z').getUTCDay()
      if (dow === 0 || !col) {
        col = new Array(7).fill(null)
        weeks.push(col)
      }
      col[dow] = d
    }

    const totalM = html.match(/([\d,]+)\s+contributions?\s+in\s+the\s+last\s+year/i)
    const total = totalM ? parseInt(totalM[1].replace(/,/g, ''), 10) : null
    return { weeks, total, count: days.length }
  }

  async function getData() {
    if (cache) return cache
    try {
      const res = await fetch(`https://github.com/users/${username}/contributions`, {
        headers: { 'x-requested-with': 'XMLHttpRequest', 'User-Agent': 'Mozilla/5.0' },
      })
      if (!res.ok) throw new Error('HTTP ' + res.status)
      cache = parse(await res.text())
      console.log(`[github-contributions] ${cache.count} days, ${cache.total} contributions`)
    } catch (e) {
      console.warn('[github-contributions] fetch failed, graph will be hidden:', e.message)
      cache = { weeks: [], total: null, count: 0 }
    }
    return cache
  }

  return {
    name: 'github-contributions',
    resolveId(id) {
      if (id === VIRTUAL_ID) return RESOLVED_ID
    },
    async load(id) {
      if (id === RESOLVED_ID) return `export default ${JSON.stringify(await getData())}`
    },
  }
}

// Published blog posts → routes, for prerendering and the sitemap.
const dynamicRoutes = readPosts(BLOG_DIR).map((p) => '/articles/' + p.slug)

// Old URLs kept only as redirects: never prerendered or listed in the sitemap.
const REDIRECTED = ['/certifications', '/resume', '/projects', '/blog']

// Sitemap lastmod: each article's own date; listing pages use the newest article.
const postDates = Object.fromEntries(
  readPosts(BLOG_DIR).map((p) => ['/articles/' + p.slug, new Date(`${p.updated || p.date}T00:00:00Z`)]),
)
const newest = new Date(Math.max(...Object.values(postDates).map(Number), Date.parse('2026-12-15')))
const sitemapLastmod = { '*': newest, ...postDates }

// Generate an RSS 2.0 feed from the blog at build time.
function rssFeed() {
  return {
    name: 'rss-feed',
    generateBundle() {
      const posts = readPosts(BLOG_DIR)
      const items = posts
        .map((p) => {
          const url = `${SITE_URL}/articles/${p.slug}`
          return `    <item>
      <title>${xmlEscape(p.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${new Date(p.date + 'T00:00:00Z').toUTCString()}</pubDate>
      <description>${xmlEscape(p.description)}</description>
${p.tags.map((t) => `      <category>${xmlEscape(t)}</category>`).join('\n')}
      <content:encoded><![CDATA[${marked(p.content)}]]></content:encoded>
    </item>`
        })
        .join('\n')
      const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${xmlEscape(SITE_NAME)} | Articles</title>
    <link>${SITE_URL}/articles</link>
    <description>${xmlEscape(SITE_DESCRIPTION)}</description>
    <language>en-us</language>
    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml"/>
${items}
  </channel>
</rss>`
      this.emitFile({ type: 'asset', fileName: 'rss.xml', source: xml })
    },
  }
}

// Greedy word-wrap into lines of at most ~`perLine` characters.
function wrapWords(text, perLine) {
  const lines = []
  let line = ''
  for (const w of String(text).split(/\s+/).filter(Boolean)) {
    if (line && (line + ' ' + w).length > perLine) {
      lines.push(line)
      line = w
    } else {
      line = line ? line + ' ' + w : w
    }
  }
  if (line) lines.push(line)
  return lines
}

// Fit a title on the card: keep the large size when it fits in 3 lines,
// otherwise shrink to 4 lines. Only if even that overflows, cut at a whole
// word and add an ellipsis (never mid-word).
function fitTitle(title) {
  const big = wrapWords(title, 22)
  if (big.length <= 3) return { lines: big, size: big.length >= 3 ? 74 : big.length === 2 ? 92 : 104 }
  const small = wrapWords(title, 28)
  if (small.length <= 4) return { lines: small, size: 60 }
  const lines = small.slice(0, 4)
  const words = lines[3].split(' ')
  while (words.length > 1 && (words.join(' ') + '…').length > 28) words.pop()
  lines[3] = words.join(' ').replace(/[\s,.;:–—-]+$/, '') + '…'
  return { lines, size: 60 }
}

// Ubuntu fonts for the social cards (Ubuntu Font Licence 1.0, see build/og-fonts/UFL.txt).
const OG_FONTS = ['Ubuntu-Regular.ttf', 'Ubuntu-Bold.ttf', 'UbuntuMono-Regular.ttf'].map((f) =>
  resolve(__dirname, 'build/og-fonts', f),
)

// Rasterize a 1200×630 branded social card to PNG (resvg + bundled Ubuntu fonts).
function renderCard({ kicker, title, subtitle }) {
  const { lines, size } = fitTitle(title)
  const startY = 300 - (lines.length - 1) * (size * 0.6)
  const titleSvg = lines
    .map((l, i) => `<text x="80" y="${startY + i * size * 1.15}" font-family="Ubuntu, sans-serif" font-size="${size}" font-weight="700" fill="url(#g)">${xmlEscape(l)}</text>`)
    .join('')
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#939dfa"/><stop offset="50%" stop-color="#22d3ee"/><stop offset="100%" stop-color="#34d399"/>
    </linearGradient>
    <radialGradient id="glow" cx="15%" cy="20%" r="60%">
      <stop offset="0%" stop-color="#939dfa" stop-opacity="0.20"/><stop offset="100%" stop-color="#939dfa" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1200" height="630" fill="#0a0a0a"/>
  <rect width="1200" height="630" fill="url(#glow)"/>
  <rect x="4" y="4" width="1192" height="622" rx="24" fill="none" stroke="#3a3a3a" stroke-width="2"/>
  <text x="80" y="130" font-family="Ubuntu Mono, monospace" font-size="26" fill="#939dfa" letter-spacing="2">${xmlEscape(kicker)}</text>
  ${titleSvg}
  <text x="80" y="540" font-family="Ubuntu, sans-serif" font-size="34" fill="#a3a3a3">${xmlEscape(subtitle)}</text>
</svg>`
  return new Resvg(svg, {
    fitTo: { mode: 'width', value: 1200 },
    // Bundled fonts so cards render identically on every build machine.
    font: { fontFiles: OG_FONTS, loadSystemFonts: false, defaultFontFamily: 'Ubuntu' },
  })
    .render()
    .asPng()
}

// Generate the site card + one card per blog post as real PNGs.
function ogImages() {
  return {
    name: 'og-images',
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'og-image.png',
        source: renderCard({ kicker: '$ whoami', title: SITE_NAME, subtitle: 'Problem Solver · AI & Modern Tech · @rndx_dev' }),
      })
      for (const p of readPosts(BLOG_DIR)) {
        this.emitFile({
          type: 'asset',
          fileName: `og/${p.slug}.png`,
          source: renderCard({ kicker: 'ARTICLE · rndx.dev', title: p.title, subtitle: 'by @rndx_dev · rndx.dev' }),
        })
      }
    },
  }
}

export default defineConfig({
  plugins: [
    vue(),
    tailwindcss(),
    githubContributions('rndxdev'),
    rssFeed(),
    ogImages(),
    Sitemap({
      hostname: SITE_URL,
      dynamicRoutes: ['/about', '/articles', '/contact', ...dynamicRoutes],
      exclude: ['/:pathMatch(.*)*', ...REDIRECTED],
      readable: true,
      lastmod: sitemapLastmod,
      changefreq: { '*': 'monthly', '/': 'weekly', '/articles': 'weekly' },
      priority: { '*': 0.6, '/': 1.0, '/articles': 0.9, ...Object.fromEntries(dynamicRoutes.map((r) => [r, 0.8])) },
    }),
  ],
  // vite-ssg: prerender every static route plus each blog post to real HTML.
  ssgOptions: {
    formatting: 'minify',
    includedRoutes(paths) {
      // Skip dynamic patterns and old URLs that only redirect (see public/_redirects).
      const staticPaths = paths.filter((p) => !p.includes(':') && !REDIRECTED.includes(p))
      return [...new Set([...staticPaths, ...dynamicRoutes])]
    },
  },
  resolve: {
    alias: {
      '@': '/src',
    },
  },
  optimizeDeps: {
    include: [
      'marked',
      'highlight.js/lib/core',
      'highlight.js/lib/languages/javascript',
      'highlight.js/lib/languages/typescript',
      'highlight.js/lib/languages/css',
      'highlight.js/lib/languages/bash',
      'highlight.js/lib/languages/json',
      'highlight.js/lib/languages/xml',
      'highlight.js/lib/languages/python',
      'highlight.js/lib/languages/sql',
      'highlight.js/lib/languages/php',
    ],
  },
})
