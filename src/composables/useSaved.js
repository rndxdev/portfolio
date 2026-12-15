import { ref } from 'vue'

// Reading list, kept in the visitor's own browser (no account needed).
const KEY = 'rndx:saved'
const saved = ref([])
let loaded = false

function read(raw) {
  try {
    const v = JSON.parse(raw || '[]')
    return Array.isArray(v) ? v : []
  } catch {
    return []
  }
}

function load() {
  if (loaded || typeof window === 'undefined') return
  loaded = true
  saved.value = read(localStorage.getItem(KEY))
  // Keep tabs in sync.
  window.addEventListener('storage', (e) => {
    if (e.key === KEY) saved.value = read(e.newValue)
  })
}

export function useSaved() {
  return {
    saved,
    load,
    isSaved: (slug) => saved.value.includes(slug),
    toggle(slug) {
      load()
      saved.value = saved.value.includes(slug) ? saved.value.filter((s) => s !== slug) : [slug, ...saved.value]
      try {
        localStorage.setItem(KEY, JSON.stringify(saved.value))
      } catch {
        /* storage full or blocked */
      }
    },
  }
}
