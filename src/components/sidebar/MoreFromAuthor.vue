<template>
  <SidebarBox v-if="others.length" :title="`More from ${AUTHOR.name}`">
    <ul class="divide-y divide-border/60">
      <li v-for="p in others" :key="p.slug">
        <router-link :to="`/articles/${p.slug}`" class="block px-4 py-3 hover:bg-text/5 transition-colors">
          <span class="block text-sm font-medium text-text leading-snug">{{ p.title }}</span>
          <span class="flex flex-wrap gap-x-2 mt-1 text-xs text-muted">
            <span v-for="t in p.tags.slice(0, 3)" :key="t">#{{ t }}</span>
          </span>
        </router-link>
      </li>
    </ul>
  </SidebarBox>
</template>

<script setup>
import { computed } from 'vue'
import SidebarBox from './SidebarBox.vue'
import { AUTHOR } from '../../site.config.js'

const props = defineProps({
  posts: { type: Array, required: true },
  current: { type: String, required: true },
  limit: { type: Number, default: 4 },
})

// Same-tag articles first, then the newest of the rest.
const others = computed(() => {
  const cur = props.posts.find((p) => p.slug === props.current)
  const rest = props.posts.filter((p) => p.slug !== props.current)
  const shared = (p) => (cur ? p.tags.filter((t) => cur.tags.includes(t)).length : 0)
  return [...rest].sort((a, b) => shared(b) - shared(a) || b.date - a.date).slice(0, props.limit)
})
</script>
