<template>
  <button
    type="button"
    @click.prevent="toggle(slug)"
    :aria-pressed="saved"
    :aria-label="saved ? 'Remove from your reading list' : 'Save to your reading list'"
    :title="saved ? 'Saved to your reading list' : 'Save for later'"
    :class="[
      'inline-flex items-center gap-1.5 rounded-md transition-colors',
      compact ? 'p-2' : 'px-3 py-1.5 text-sm',
      saved ? 'text-accent bg-accent/10 hover:bg-accent/20' : 'text-muted hover:text-text hover:bg-text/5',
    ]"
  >
    <svg class="w-5 h-5" :fill="saved ? 'currentColor' : 'none'" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24" aria-hidden="true">
      <path stroke-linecap="round" stroke-linejoin="round" d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0111.186 0z" />
    </svg>
    <span v-if="!compact">{{ saved ? 'Saved' : 'Save' }}</span>
  </button>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useSaved } from '../../composables/useSaved.js'

const props = defineProps({
  slug: { type: String, required: true },
  compact: { type: Boolean, default: false },
})

const { isSaved, toggle, load } = useSaved()
const saved = computed(() => isSaved(props.slug))
onMounted(load)
</script>
