// Shared helpers for article cards, pages and sidebars.

const TAG_COLORS = ['text-accent', 'text-emerald', 'text-cyan', 'text-amber', 'text-rose']

/** Stable color per tag, so #ai is always the same color everywhere. */
export function tagColor(tag) {
  let h = 0
  for (const c of tag) h = (h * 31 + c.charCodeAt(0)) >>> 0
  return TAG_COLORS[h % TAG_COLORS.length]
}

export function formatDate(date) {
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

export function isoDate(date) {
  return date.toISOString().split('T')[0]
}

/** Tag counts, most used first. */
export function popularTags(posts) {
  const counts = new Map()
  for (const p of posts) for (const t of p.tags) counts.set(t, (counts.get(t) || 0) + 1)
  return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).map(([tag, count]) => ({ tag, count }))
}
