<template>
  <div ref="root" class="relative">
    <slot />
    <transition name="quote-pop">
      <a
        v-if="quote"
        :href="shareUrl"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Post the highlighted text on X (opens in new tab)"
        class="z-40 inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-text text-bg text-xs font-medium shadow-xl hover:bg-white transition-colors whitespace-nowrap"
        :class="touch ? 'fixed bottom-6 left-1/2 -translate-x-1/2' : 'absolute -translate-x-1/2 -translate-y-full'"
        :style="touch ? undefined : { left: `${pos.x}px`, top: `${pos.y}px` }"
        @mousedown.prevent
        @click="clear"
      >
        <svg class="w-3 h-3" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
        Post quote
      </a>
    </transition>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { X_HANDLE } from '../../site.config.js'

const props = defineProps({
  title: { type: String, required: true },
  url: { type: String, required: true },
})

const root = ref(null)
const quote = ref('')
const pos = ref({ x: 0, y: 0 })
const touch = ref(false)

const shareUrl = computed(() => {
  const q = quote.value.length > 200 ? quote.value.slice(0, 199).trimEnd() + '…' : quote.value
  const t = props.title.length > 40 ? props.title.slice(0, 39).trimEnd() + '…' : props.title
  const text = `“${q}”\n\nfrom “${t}” by @${X_HANDLE}`
  return `https://x.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(props.url)}`
})

function clear() {
  setTimeout(() => {
    quote.value = ''
    window.getSelection()?.removeAllRanges()
  }, 0)
}

function update() {
  const sel = window.getSelection()
  const text = sel?.toString().replace(/\s+/g, ' ').trim() || ''
  if (!sel || sel.rangeCount === 0 || text.length < 12 || !root.value) {
    quote.value = ''
    return
  }
  const range = sel.getRangeAt(0)
  if (!root.value.contains(range.commonAncestorContainer)) {
    quote.value = ''
    return
  }
  const r = range.getBoundingClientRect()
  const box = root.value.getBoundingClientRect()
  pos.value = { x: r.left + r.width / 2 - box.left, y: r.top - box.top - 8 }
  quote.value = text
}

let timer
function onSelectionChange() {
  clearTimeout(timer)
  timer = setTimeout(update, 120)
}

onMounted(() => {
  touch.value = matchMedia('(pointer: coarse)').matches
  document.addEventListener('selectionchange', onSelectionChange)
})
onUnmounted(() => {
  clearTimeout(timer)
  document.removeEventListener('selectionchange', onSelectionChange)
})
</script>

<style scoped>
.quote-pop-enter-active,
.quote-pop-leave-active {
  transition: opacity 0.15s ease;
}
.quote-pop-enter-from,
.quote-pop-leave-to {
  opacity: 0;
}
</style>
