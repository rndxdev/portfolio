<template>
  <!-- Desktop: sticky vertical rail. Mobile: fixed bottom bar. -->
  <div
    role="toolbar"
    aria-label="Article actions"
    class="z-30 flex items-center justify-around gap-1
           fixed bottom-0 inset-x-0 border-t border-border bg-bg/95 backdrop-blur-md px-2 py-1.5
           md:static md:flex-col md:justify-start md:gap-3 md:border-0 md:bg-transparent md:backdrop-blur-none md:p-0"
  >
    <div class="flex flex-col items-center">
      <SaveButton :slug="slug" compact />
      <span class="hidden md:block text-[11px] text-muted -mt-0.5">{{ isSaved(slug) ? 'Saved' : 'Save' }}</span>
    </div>

    <a :href="xShare" target="_blank" rel="noopener noreferrer" aria-label="Share on X (opens in new tab)" title="Share on X"
      class="flex flex-col items-center p-2 rounded-md text-muted hover:text-text hover:bg-text/5 transition-colors">
      <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
      <span class="hidden md:block text-[11px] mt-0.5">Post</span>
    </a>

    <button type="button" @click="copyLink" :aria-label="copied ? 'Link copied' : 'Copy link'" title="Copy link"
      class="flex flex-col items-center p-2 rounded-md text-muted hover:text-text hover:bg-text/5 transition-colors">
      <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24" aria-hidden="true">
        <path v-if="!copied" stroke-linecap="round" stroke-linejoin="round" d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m13.35-.622l1.757-1.757a4.5 4.5 0 00-6.364-6.364l-4.5 4.5a4.5 4.5 0 001.242 7.244" />
        <path v-else stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5" />
      </svg>
      <span class="hidden md:block text-[11px] mt-0.5">{{ copied ? 'Copied' : 'Link' }}</span>
    </button>

    <a href="#share-heading" aria-label="More ways to share" title="More ways to share"
      class="flex flex-col items-center p-2 rounded-md text-muted hover:text-text hover:bg-text/5 transition-colors">
      <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24" aria-hidden="true">
        <path stroke-linecap="round" stroke-linejoin="round" d="M7.217 10.907a2.25 2.25 0 100 2.186m0-2.186c.18.324.283.696.283 1.093s-.103.77-.283 1.093m0-2.186l9.566-5.314m-9.566 7.5l9.566 5.314m0 0a2.25 2.25 0 103.935 2.186 2.25 2.25 0 00-3.935-2.186zm0-12.814a2.25 2.25 0 103.933-2.185 2.25 2.25 0 00-3.933 2.185z" />
      </svg>
      <span class="hidden md:block text-[11px] mt-0.5">Share</span>
    </a>
    <p class="sr-only" role="status">{{ copied ? 'Link copied to clipboard' : '' }}</p>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import SaveButton from '../feed/SaveButton.vue'
import { useSaved } from '../../composables/useSaved.js'
import { X_HANDLE } from '../../site.config.js'

const props = defineProps({
  slug: { type: String, required: true },
  title: { type: String, required: true },
  url: { type: String, required: true },
})

const { isSaved } = useSaved()
const copied = ref(false)

const xShare = computed(
  () => `https://x.com/intent/tweet?text=${encodeURIComponent(props.title)}&url=${encodeURIComponent(props.url)}&via=${X_HANDLE}`,
)

async function copyLink() {
  try {
    await navigator.clipboard.writeText(props.url)
  } catch {
    const ta = document.createElement('textarea')
    ta.value = props.url
    ta.style.position = 'fixed'
    ta.style.opacity = '0'
    document.body.appendChild(ta)
    ta.select()
    document.execCommand('copy')
    document.body.removeChild(ta)
  }
  copied.value = true
  setTimeout(() => (copied.value = false), 2000)
}
</script>
