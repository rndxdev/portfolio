<template>
  <a
    :href="X_FOLLOW_URL"
    target="_blank"
    rel="noopener noreferrer"
    :aria-label="accessibleName"
    :class="[
      'group inline-flex items-center justify-center gap-2 font-medium rounded-lg transition-all duration-300',
      size === 'sm' ? 'px-3 py-1.5 text-xs' : size === 'lg' ? 'px-7 py-3.5 text-base' : 'px-6 py-3 text-sm',
      variant === 'outline'
        ? 'border border-border text-text hover:border-text hover:bg-text/5'
        : 'bg-text text-bg hover:bg-white hover:scale-105 shadow-[0_0_24px_rgba(255,255,255,0.12)] hover:shadow-[0_0_32px_rgba(255,255,255,0.25)]',
    ]"
  >
    <svg :class="size === 'sm' ? 'w-3.5 h-3.5' : 'w-4 h-4'" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
    <span>{{ text }}</span>
  </a>
</template>

<script setup>
import { computed } from 'vue'
import { X_HANDLE, X_FOLLOW_URL } from '../../site.config.js'

const props = defineProps({
  size: { type: String, default: 'md' }, // 'sm' | 'md' | 'lg'
  variant: { type: String, default: 'solid' }, // 'solid' | 'outline'
  label: { type: String, default: undefined },
})

// WCAG 2.5.3 Label in Name: the accessible name starts with the visible text,
// so voice-control users can say what they see ("click Follow").
const text = computed(() => props.label ?? `Follow @${X_HANDLE}`)
const accessibleName = computed(() =>
  `${text.value}${/\bon X\b/.test(text.value) ? '' : ' on X'} (opens in new tab)`,
)
</script>
