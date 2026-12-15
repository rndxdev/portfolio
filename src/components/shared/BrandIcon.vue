<template>
  <svg :class="sizeClass" role="img" viewBox="0 0 24 24" :aria-label="label ? icon.title : undefined" :aria-hidden="label ? undefined : 'true'"
    :style="{ color: color ? fill : undefined }" fill="currentColor">
    <title v-if="label">{{ icon.title }}</title>
    <path :d="icon.path" />
  </svg>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  icon: { type: Object, required: true }, // a simple-icons entry: { title, hex, path }
  color: { type: Boolean, default: true }, // brand color vs currentColor
  label: { type: Boolean, default: false },
  sizeClass: { type: String, default: 'w-5 h-5' },
})

// Near-black brand colors (Notion, Anthropic…) would vanish on the dark theme.
const fill = computed(() => {
  const h = props.icon.hex
  const r = parseInt(h.slice(0, 2), 16), g = parseInt(h.slice(2, 4), 16), b = parseInt(h.slice(4, 6), 16)
  const lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255
  return lum < 0.25 ? '#e5e5e5' : `#${h}`
})
</script>
